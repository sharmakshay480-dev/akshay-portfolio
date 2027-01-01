import { useCallback, useEffect, useRef, useState } from 'react';

const SECTION_IDS = ['top', 'work', 'lab', 'about', 'contact'];
const RING_DELAYS = [0, 45, 90, 135];

export function triggerWormholeJump() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('wormhole:jump'));
  }
}

export default function WormholeOverlay() {
  const [jumpKey, setJumpKey] = useState(0);
  const [blurActive, setBlurActive] = useState(false);
  const cooldownRef = useRef(0);
  const lastSectionRef = useRef('top');

  const fireJump = useCallback(() => {
    const now = Date.now();
    if (now < cooldownRef.current) return;
    cooldownRef.current = now + 750;

    setJumpKey((k) => k + 1);
    setBlurActive(true);
    setTimeout(() => setBlurActive(false), 180);
  }, []);

  // Listen to explicit DepthNav / 3D Door jumps
  useEffect(() => {
    const onJump = () => fireJump();
    window.addEventListener('wormhole:jump', onJump);
    return () => window.removeEventListener('wormhole:jump', onJump);
  }, [fireJump]);

  // Trigger when crossing major section thresholds
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id !== lastSectionRef.current) {
            lastSectionRef.current = entry.target.id;
            fireJump();
            break;
          }
        }
      },
      { threshold: 0.45 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [fireJump]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9750] overflow-hidden"
      style={{ perspective: '900px' }}
    >
      <style>{`
        @keyframes wormholeRingPass {
          0% {
            opacity: 0.85;
            transform: translate(-50%, -50%) translateZ(-300px) scale(0.2);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) translateZ(420px) scale(2.8);
          }
        }
        .wormhole-ring {
          animation: wormholeRingPass 0.52s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Brief 180ms radial zoom blur */}
      <div
        className={`absolute inset-0 transition-opacity duration-150 ${
          blurActive ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backdropFilter: blurActive ? 'blur(4px)' : 'none',
          background:
            'radial-gradient(circle at 50% 50%, transparent 25%, rgba(255,42,42,0.08) 70%, rgba(5,5,7,0.35) 100%)',
        }}
      />

      {/* Concentric 3D Perspective Glowing Rings */}
      {jumpKey > 0 && (
        <div key={jumpKey} className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
          {RING_DELAYS.map((delayMs, idx) => (
            <div
              key={delayMs}
              className="wormhole-ring absolute left-1/2 top-1/2 h-56 w-56 rounded-full border will-change-transform"
              style={{
                animationDelay: `${delayMs}ms`,
                borderColor:
                  idx % 2 === 0 ? 'rgba(255, 42, 42, 0.65)' : 'rgba(242, 239, 233, 0.45)',
                boxShadow:
                  idx % 2 === 0
                    ? '0 0 28px rgba(255, 42, 42, 0.35)'
                    : '0 0 20px rgba(242, 239, 233, 0.2)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
