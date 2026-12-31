import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DEPTH_RINGS = [-120, -320, -540, -760];

const DUST_PARTICLES = [
  { x: '14%', y: '22%', size: 2.5, z: 75, color: '#FF2A2A', opacity: 0.4 },
  { x: '82%', y: '26%', size: 2, z: 120, color: '#FFFFFF', opacity: 0.3 },
  { x: '24%', y: '70%', size: 2.5, z: 95, color: '#FFFFFF', opacity: 0.25 },
  { x: '76%', y: '66%', size: 3, z: 65, color: '#FF2A2A', opacity: 0.35 },
  { x: '46%', y: '16%', size: 2, z: 145, color: '#FFFFFF', opacity: 0.3 },
  { x: '88%', y: '80%', size: 2, z: 85, color: '#FFFFFF', opacity: 0.25 },
  { x: '10%', y: '54%', size: 2, z: 130, color: '#FF2A2A', opacity: 0.3 },
  { x: '60%', y: '84%', size: 2.5, z: 100, color: '#FFFFFF', opacity: 0.28 },
];

export default function SpatialRoom() {
  const cameraSwayRef = useRef(null);
  const corridorRef = useRef(null);

  // Cursor-driven & gyroscope 3D room parallax tilt
  useEffect(() => {
    const target = { rx: 0, ry: 0 };
    const current = { rx: 0, ry: 0 };
    let rafId = null;

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      target.ry = clamp(nx * 3, -3, 3);
      target.rx = clamp(-ny * 2.5, -2.5, 2.5);
    };

    const onDeviceOrientation = (e) => {
      if (e.beta === null || e.gamma === null) return;
      target.ry = clamp((e.gamma / 45) * 3, -3, 3);
      target.rx = clamp(((e.beta - 45) / 45) * 2.5, -2.5, 2.5);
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

  // Scroll-linked corridor depth pull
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
      style={{ perspective: '1800px' }}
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
          {/* Soft Volumetric Spotlight Shafts */}
          <div
            className="absolute -left-[10%] -top-[20%] h-[135vh] w-[48vw] origin-top-left -rotate-[22deg] opacity-30 blur-3xl"
            style={{
              transform: 'translateZ(-160px) rotate(-22deg)',
              background:
                'linear-gradient(180deg, rgba(255,42,42,0.18) 0%, rgba(255,255,255,0.04) 45%, transparent 100%)',
            }}
          />
          <div
            className="absolute -right-[10%] -top-[20%] h-[135vh] w-[42vw] origin-top-right rotate-[22deg] opacity-20 blur-3xl"
            style={{
              transform: 'translateZ(-220px) rotate(22deg)',
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,42,42,0.08) 45%, transparent 100%)',
            }}
          />

          {/* Receding Grid Floor (rotateX(75deg)) */}
          <div
            className="absolute -left-[25%] bottom-[-15%] h-[130vh] w-[150%] origin-bottom opacity-30"
            style={{
              transform: 'rotateX(75deg) translateZ(-60px)',
              backgroundImage: `
                linear-gradient(to right, rgba(255, 42, 42, 0.26) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.12) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px',
              maskImage: 'radial-gradient(ellipse at 50% 35%, black 15%, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(ellipse at 50% 35%, black 15%, transparent 72%)',
            }}
          />

          {/* Receding Ceiling */}
          <div
            className="absolute -left-[25%] top-[-15%] h-[130vh] w-[150%] origin-top opacity-20"
            style={{
              transform: 'rotateX(-75deg) translateZ(-60px)',
              backgroundImage: `
                linear-gradient(to right, rgba(255, 255, 255, 0.12) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 42, 42, 0.2) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px',
              maskImage: 'radial-gradient(ellipse at 50% 65%, black 15%, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(ellipse at 50% 65%, black 15%, transparent 72%)',
            }}
          />

          {/* Staggered Glowing Depth Rings */}
          {DEPTH_RINGS.map((zDepth, idx) => (
            <div
              key={zDepth}
              className="absolute left-1/2 top-1/2 h-[66vh] w-[68vw] -translate-x-1/2 -translate-y-1/2 rounded-xl border"
              style={{
                borderColor:
                  idx % 2 === 0 ? 'rgba(255, 42, 42, 0.12)' : 'rgba(255, 255, 255, 0.05)',
                transform: `translate(-50%, -50%) translateZ(${zDepth}px)`,
              }}
            />
          ))}

          {/* Floating Dust Particles at Staggered Z-Depths */}
          {DUST_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="absolute rounded-full"
              style={{
                left: p.x,
                top: p.y,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                opacity: p.opacity,
                boxShadow: `0 0 10px ${p.color}`,
                transform: `translateZ(${p.z}px)`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
