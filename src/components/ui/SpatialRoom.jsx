import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WALL_RIBS_Z = [-80, -240, -400, -560, -720, -880];

export default function SpatialRoom() {
  const swayRef = useRef(null);
  const corridorRef = useRef(null);
  const spotlightRef = useRef(null);
  const nebulaRef = useRef(null);
  const horizonRef = useRef(null);

  // Desktop mousemove + mobile deviceorientation camera sway
  useEffect(() => {
    const target = { rx: 0, ry: 0 };
    const current = { rx: 0, ry: 0 };
    let rafId = null;

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      target.ry = clamp(nx * 2.4, -2.4, 2.4);
      target.rx = clamp(-ny * 2, -2, 2);
    };

    const onDeviceOrientation = (e) => {
      if (e.beta === null || e.gamma === null) return;
      target.ry = clamp((e.gamma / 45) * 2.4, -2.4, 2.4);
      target.rx = clamp(((e.beta - 45) / 45) * 2, -2, 2);
    };

    const tick = () => {
      current.rx += (target.rx - current.rx) * 0.08;
      current.ry += (target.ry - current.ry) * 0.08;

      if (swayRef.current) {
        swayRef.current.style.transform = `rotateX(${current.rx.toFixed(3)}deg) rotateY(${current.ry.toFixed(3)}deg)`;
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

  // GSAP ScrollTrigger Z-axis camera push + spotlight drift
  useEffect(() => {
    const corridor = corridorRef.current;
    const spotlight = spotlightRef.current;
    if (!corridor) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        corridor,
        { z: 0 },
        {
          z: 520,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
          },
        }
      );

      if (spotlight) {
        gsap.fromTo(
          spotlight,
          { xPercent: -12, opacity: 0.85 },
          {
            xPercent: 14,
            opacity: 0.55,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1.2,
            },
          }
        );
      }

      if (nebulaRef.current) {
        gsap.fromTo(
          nebulaRef.current,
          { yPercent: 6, scale: 1 },
          {
            yPercent: -10,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1.2,
            },
          }
        );
      }

      if (horizonRef.current) {
        gsap.fromTo(
          horizonRef.current,
          { yPercent: 14, opacity: 0.75 },
          {
            yPercent: -8,
            opacity: 0.35,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1.2,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ perspective: '1400px' }}
    >
      <div
        ref={swayRef}
        className="relative h-full w-full will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Deep-Space Layered Radial Nebula Clouds */}
        <div
          ref={nebulaRef}
          className="pointer-events-none absolute -inset-24 will-change-transform"
          style={{
            transform: 'translateZ(-340px) scale(1.22)',
            background: `
              radial-gradient(ellipse 65% 50% at 24% 30%, rgba(13, 14, 31, 0.88) 0%, transparent 70%),
              radial-gradient(ellipse 52% 45% at 76% 42%, rgba(58, 8, 8, 0.62) 0%, transparent 68%),
              radial-gradient(ellipse 70% 55% at 50% 78%, rgba(13, 14, 31, 0.65) 0%, #050507 80%)
            `,
          }}
        />

        {/* Passing Lens-Flare Light Streaks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[28%] h-[1px] opacity-35 blur-[1px]"
          style={{
            transform: 'translateZ(-190px) rotate(-6deg)',
            background:
              'linear-gradient(90deg, transparent 5%, rgba(255,42,42,0.55) 35%, rgba(242,239,233,0.75) 50%, rgba(255,42,42,0.45) 65%, transparent 95%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[68%] h-[1px] opacity-25 blur-[1px]"
          style={{
            transform: 'translateZ(-240px) rotate(4deg)',
            background:
              'linear-gradient(90deg, transparent 12%, rgba(242,239,233,0.5) 50%, transparent 88%)',
          }}
        />

        {/* Faint Curved Glowing Orbital Horizon Arc */}
        <div
          ref={horizonRef}
          className="pointer-events-none absolute left-1/2 top-[56vh] h-[160vw] w-[160vw] -translate-x-1/2 rounded-full will-change-transform"
          style={{
            transform: 'translateX(-50%) translateZ(-260px)',
            borderTop: '1px solid rgba(255, 42, 42, 0.28)',
            boxShadow:
              '0 -18px 80px rgba(255, 42, 42, 0.12), inset 0 24px 90px rgba(13, 14, 31, 0.85)',
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(58, 8, 8, 0.22) 0%, rgba(13, 14, 31, 0.35) 18%, rgba(5, 5, 7, 0.96) 55%)',
          }}
        />

        {/* Volumetric Overhead Spotlight Cone */}
        <div
          ref={spotlightRef}
          className="pointer-events-none absolute -top-[18%] left-1/2 h-[95vh] w-[90vw] -translate-x-1/2 blur-3xl will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse 52% 60% at 50% 18%, rgba(255,42,42,0.16) 0%, rgba(217,164,65,0.06) 38%, rgba(5,5,7,0) 75%)',
          }}
        />

        <div
          ref={corridorRef}
          className="relative h-full w-full will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Perspective Grid Floor (rotateX(76deg)) */}
          <div
            className="absolute -left-[30%] bottom-[-12%] h-[135vh] w-[160%] origin-bottom opacity-30"
            style={{
              transform: 'rotateX(76deg) translateZ(-70px)',
              backgroundImage: `
                linear-gradient(to right, rgba(255, 255, 255, 0.14) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 42, 42, 0.22) 1px, transparent 1px)
              `,
              backgroundSize: '84px 84px',
              maskImage: 'radial-gradient(ellipse at 50% 30%, black 12%, transparent 70%)',
              WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, black 12%, transparent 70%)',
            }}
          />

          {/* Side Wall Vertical Architectural Light Ribs */}
          {WALL_RIBS_Z.map((zPos, idx) => (
            <div
              key={zPos}
              className="absolute inset-x-0 top-1/2 flex h-[76vh] -translate-y-1/2 items-center justify-between px-[8vw]"
              style={{ transform: `translateY(-50%) translateZ(${zPos}px)` }}
            >
              {/* Left wall vertical light rib */}
              <span
                className="h-full w-[1px]"
                style={{
                  background:
                    idx % 2 === 0
                      ? 'linear-gradient(180deg, transparent 0%, rgba(255,42,42,0.38) 50%, transparent 100%)'
                      : 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.16) 50%, transparent 100%)',
                }}
              />
              {/* Right wall vertical light rib */}
              <span
                className="h-full w-[1px]"
                style={{
                  background:
                    idx % 2 === 0
                      ? 'linear-gradient(180deg, transparent 0%, rgba(255,42,42,0.38) 50%, transparent 100%)'
                      : 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.16) 50%, transparent 100%)',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
