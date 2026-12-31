import { useEffect, useRef } from 'react';

const DUST_PARTICLES = [
  { x: '12%', y: '18%', size: 3, z: 70, color: '#FF2A2A', opacity: 0.45 },
  { x: '84%', y: '24%', size: 2, z: 110, color: '#FFFFFF', opacity: 0.35 },
  { x: '26%', y: '72%', size: 2.5, z: 90, color: '#00E5FF', opacity: 0.3 },
  { x: '74%', y: '68%', size: 3, z: 60, color: '#FF2A2A', opacity: 0.4 },
  { x: '48%', y: '14%', size: 2, z: 130, color: '#FFFFFF', opacity: 0.35 },
  { x: '91%', y: '82%', size: 2.5, z: 80, color: '#FFFFFF', opacity: 0.28 },
  { x: '8%', y: '56%', size: 2, z: 120, color: '#00E5FF', opacity: 0.32 },
  { x: '62%', y: '88%', size: 3, z: 95, color: '#FF2A2A', opacity: 0.36 },
];

export default function SpatialStage() {
  const roomRef = useRef(null);

  useEffect(() => {
    const target = { rx: 0, ry: 0 };
    const current = { rx: 0, ry: 0 };
    let rafId = null;

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      target.ry = clamp(nx * 3, -3, 3);
      target.rx = clamp(-ny * 3, -3, 3);
    };

    const onDeviceOrientation = (e) => {
      if (e.beta === null || e.gamma === null) return;
      target.ry = clamp((e.gamma / 45) * 3, -3, 3);
      target.rx = clamp(((e.beta - 45) / 45) * 3, -3, 3);
    };

    const tick = () => {
      current.rx += (target.rx - current.rx) * 0.08;
      current.ry += (target.ry - current.ry) * 0.08;

      if (roomRef.current) {
        roomRef.current.style.transform = `perspective(1600px) rotateX(${current.rx.toFixed(3)}deg) rotateY(${current.ry.toFixed(3)}deg)`;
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

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
      style={{ perspective: '1600px' }}
    >
      <div
        ref={roomRef}
        className="relative h-full w-full will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Deep Back Plane: Spatial Micro Grid Lines */}
        <div
          className="absolute -inset-16 opacity-[0.12]"
          style={{
            transform: 'translateZ(-180px) scale(1.14)',
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.14) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.14) 1px, transparent 1px)
            `,
            backgroundSize: '96px 96px',
          }}
        />

        {/* Mid Plane: Faint Depth Rings */}
        <div
          className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]"
          style={{ transform: 'translate(-50%, -50%) translateZ(-80px)' }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF2A2A]/[0.06]"
          style={{ transform: 'translate(-50%, -50%) translateZ(-120px)' }}
        />

        {/* Near Plane: Glowing Dust Particles at Varying Z-Depths */}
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
              boxShadow: `0 0 12px ${p.color}`,
              transform: `translateZ(${p.z}px)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
