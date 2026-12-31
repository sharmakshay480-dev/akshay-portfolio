import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const PARTICLE_ANGLES = [0, 60, 120, 180, 240, 300];

export default function ClickBurst() {
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    let nextId = 1;

    const handlePointerDown = (e) => {
      const id = nextId++;
      const burst = {
        id,
        x: e.clientX,
        y: e.clientY,
        jitter: Math.random() * 24,
      };

      setBursts((prev) => [...prev.slice(-6), burst]);

      setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 650);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9995] overflow-hidden"
    >
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2"
          >
            {/* Expanding Ring Ripple */}
            <motion.span
              initial={{ scale: 0.15, opacity: 0.9 }}
              animate={{ scale: 2.3, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="block h-9 w-9 rounded-full border border-[#FF2A2A] shadow-[0_0_16px_rgba(255,42,42,0.65)]"
            />

            {/* 6 Micro-Particles (#FF2A2A and #FFFFFF) */}
            {PARTICLE_ANGLES.map((deg, idx) => {
              const rad = ((deg + burst.jitter) * Math.PI) / 180;
              const dist = 24 + (idx % 2) * 10;
              const tx = Math.cos(rad) * dist;
              const ty = Math.sin(rad) * dist;
              const isCrimson = idx % 2 === 0;

              return (
                <motion.span
                  key={deg}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{ x: tx, y: ty, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.48, ease: 'easeOut' }}
                  className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    backgroundColor: isCrimson ? '#FF2A2A' : '#FFFFFF',
                    boxShadow: isCrimson
                      ? '0 0 8px rgba(255, 42, 42, 0.9)'
                      : '0 0 8px rgba(255, 255, 255, 0.85)',
                  }}
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
