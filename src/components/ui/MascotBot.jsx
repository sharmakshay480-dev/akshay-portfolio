import { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const PALETTES = [
  {
    id: 'crimson',
    name: 'Obsidian Crimson',
    dot: '#FF2A2A',
    bodyLight: '#331218',
    bodyMid: '#190A0E',
    bodyDark: '#0A0406',
    ear: '#2A0E14',
    accent: '#FF2A2A',
    stitch: 'rgba(255, 85, 85, 0.35)',
    rim: 'rgba(255, 42, 42, 0.45)',
  },
  {
    id: 'cobalt',
    name: 'Cobalt Blue',
    dot: '#3B82F6',
    bodyLight: '#284C8F',
    bodyMid: '#162B54',
    bodyDark: '#0A152C',
    ear: '#1E3A73',
    accent: '#60A5FA',
    stitch: 'rgba(147, 197, 253, 0.35)',
    rim: 'rgba(59, 130, 246, 0.45)',
  },
  {
    id: 'cream',
    name: 'Warm Cream',
    dot: '#F5E6D3',
    bodyLight: '#FFF8F0',
    bodyMid: '#EADBC8',
    bodyDark: '#BFA78C',
    ear: '#F2E4D4',
    accent: '#FF6B6B',
    stitch: 'rgba(140, 110, 85, 0.32)',
    rim: 'rgba(255, 245, 230, 0.45)',
  },
  {
    id: 'emerald',
    name: 'Emerald Lab',
    dot: '#10B981',
    bodyLight: '#1B5E4A',
    bodyMid: '#0E382C',
    bodyDark: '#061B15',
    ear: '#14493A',
    accent: '#34D399',
    stitch: 'rgba(110, 231, 183, 0.35)',
    rim: 'rgba(16, 185, 129, 0.45)',
  },
];

const PUFFS = [
  { angle: -135, dist: 46 },
  { angle: -90, dist: 54 },
  { angle: -45, dist: 46 },
  { angle: -15, dist: 48 },
  { angle: 165, dist: 44 },
  { angle: 20, dist: 44 },
];

export default function MascotBot() {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef(null);
  const headTiltRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);

  const [paletteIdx, setPaletteIdx] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isWinking, setIsWinking] = useState(false);
  const [bounceKey, setBounceKey] = useState(0);
  const [puffKey, setPuffKey] = useState(0);

  const palette = PALETTES[paletteIdx];

  // Autonomous natural blinking
  useEffect(() => {
    let timeoutId = null;
    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 2600;
      timeoutId = setTimeout(() => {
        setIsBlinking(true);
        setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 140);
      }, delay);
    };
    scheduleBlink();
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // Organic cursor tracking for both pupils AND 3D head tilt + curious idle glances
  useEffect(() => {
    const target = { px: 0, py: 0, rx: 0, ry: 0 };
    const current = { px: 0, py: 0, rx: 0, ry: 0 };
    let lastMoveTime = Date.now();
    let rafId = null;

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    const onMouseMove = (e) => {
      lastMoveTime = Date.now();
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const nx = clamp((e.clientX - cx) / Math.max(240, window.innerWidth * 0.45), -1, 1);
      const ny = clamp((e.clientY - cy) / Math.max(220, window.innerHeight * 0.45), -1, 1);

      target.px = nx * 4.2;
      target.py = ny * 3.0;
      target.ry = nx * 16;
      target.rx = -ny * 13;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let time = 0;
    const tick = () => {
      time += 0.03;

      // Curious side-to-side glance when idle for >2.5s
      if (Date.now() - lastMoveTime > 2500) {
        target.px = Math.sin(time * 0.8) * 2.6;
        target.py = Math.cos(time * 0.5) * 1.1;
        target.ry = Math.sin(time * 0.8) * 7;
        target.rx = Math.cos(time * 0.5) * 4;
      }

      // Gentle lerp delay for organic plush motion
      current.px += (target.px - current.px) * 0.085;
      current.py += (target.py - current.py) * 0.085;
      current.rx += (target.rx - current.rx) * 0.075;
      current.ry += (target.ry - current.ry) * 0.075;

      if (headTiltRef.current) {
        headTiltRef.current.style.transform = `perspective(700px) rotateX(${current.rx.toFixed(2)}deg) rotateY(${current.ry.toFixed(2)}deg)`;
      }

      const eyeTransform = `translate3d(${current.px.toFixed(2)}px, ${current.py.toFixed(2)}px, 0)`;
      if (leftPupilRef.current) leftPupilRef.current.style.transform = eyeTransform;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = eyeTransform;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMascotClick = () => {
    setBounceKey((k) => k + 1);
    setPuffKey((k) => k + 1);
    setIsWinking(true);
    setTimeout(() => setIsWinking(false), 320);
  };

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed bottom-6 right-6 z-50 flex flex-col items-center select-none"
    >
      {/* Interactive Tactile Plush 3D Mascot */}
      <div className="relative">
        {/* Particle Puff on Click */}
        {puffKey > 0 && (
          <div key={puffKey} aria-hidden="true" className="pointer-events-none absolute inset-0">
            {PUFFS.map((p, idx) => {
              const rad = (p.angle * Math.PI) / 180;
              const tx = Math.cos(rad) * p.dist;
              const ty = Math.sin(rad) * p.dist;
              return (
                <motion.span
                  key={idx}
                  initial={{ x: 46, y: 46, scale: 1, opacity: 1 }}
                  animate={{ x: 46 + tx, y: 46 + ty, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="absolute h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: idx % 2 === 0 ? palette.accent : '#FFFFFF',
                    boxShadow: `0 0 10px ${palette.accent}`,
                  }}
                />
              );
            })}
          </div>
        )}

        {/* Breathing / Idle Squish Loop */}
        <motion.div
          animate={{ y: [0, -5, 0], scaleY: [1, 1.025, 1], scaleX: [1, 0.985, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Click Squash-and-Stretch Bounce */}
          <motion.div
            key={`bounce-${bounceKey}`}
            initial={bounceKey > 0 ? { scaleX: 1, scaleY: 1, y: 0 } : false}
            animate={
              bounceKey > 0
                ? {
                    scaleX: [1, 1.24, 0.86, 1.08, 1],
                    scaleY: [1, 0.78, 1.18, 0.94, 1],
                    y: [0, 4, -16, 0],
                  }
                : undefined
            }
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* 3D Head Tilt Container (pointer-events-auto strictly on mascot body) */}
            <button
              ref={headTiltRef}
              type="button"
              onClick={handleMascotClick}
              aria-label={`Interactive ${palette.name} mascot`}
              className="pointer-events-auto relative h-24 w-24 cursor-pointer bg-transparent p-0 outline-none will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <svg
                viewBox="0 0 120 120"
                className="h-full w-full overflow-visible"
                style={{
                  filter: `drop-shadow(0 16px 28px rgba(0, 0, 0, 0.75)) drop-shadow(0 0 22px ${palette.rim})`,
                }}
              >
                <defs>
                  {/* Soft Studio 3D Inflated Sphere Gradient */}
                  <radialGradient id={`bodyGrad-${uid}`} cx="36%" cy="28%" r="72%">
                    <stop offset="0%" stopColor={palette.bodyLight} />
                    <stop offset="55%" stopColor={palette.bodyMid} />
                    <stop offset="100%" stopColor={palette.bodyDark} />
                  </radialGradient>

                  {/* Specular Fabric Sheen */}
                  <linearGradient id={`sheenGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
                    <stop offset="45%" stopColor="rgba(255,255,255,0.03)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                  </linearGradient>

                  {/* Glossy Nose Gradient */}
                  <radialGradient id={`noseGrad-${uid}`} cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#4B4B58" />
                    <stop offset="55%" stopColor="#14141A" />
                    <stop offset="100%" stopColor="#050507" />
                  </radialGradient>
                </defs>

                {/* Puffy Plush Ears / Lobes */}
                <ellipse
                  cx="26"
                  cy="28"
                  rx="16"
                  ry="18"
                  transform="rotate(-24 26 28)"
                  fill={palette.ear}
                  stroke={palette.stitch}
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <ellipse
                  cx="94"
                  cy="28"
                  rx="16"
                  ry="18"
                  transform="rotate(24 94 28)"
                  fill={palette.ear}
                  stroke={palette.stitch}
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <ellipse
                  cx="26"
                  cy="29"
                  rx="7"
                  ry="9"
                  transform="rotate(-24 26 29)"
                  fill={palette.accent}
                  opacity="0.35"
                />
                <ellipse
                  cx="94"
                  cy="29"
                  rx="7"
                  ry="9"
                  transform="rotate(24 94 29)"
                  fill={palette.accent}
                  opacity="0.35"
                />

                {/* Inflated Quilted Head Silhouette */}
                <rect
                  x="16"
                  y="20"
                  width="88"
                  height="82"
                  rx="41"
                  fill={`url(#bodyGrad-${uid})`}
                />

                {/* Subtle Fabric Sheen Overlay */}
                <ellipse cx="48" cy="40" rx="28" ry="18" fill={`url(#sheenGrad-${uid})`} />

                {/* Quilted Stitching Trim */}
                <rect
                  x="20"
                  y="24"
                  width="80"
                  height="74"
                  rx="37"
                  fill="none"
                  stroke={palette.stitch}
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />

                {/* Rosy Plush Cheeks */}
                <ellipse cx="32" cy="72" rx="7.5" ry="4.5" fill={palette.accent} opacity="0.38" />
                <ellipse cx="88" cy="72" rx="7.5" ry="4.5" fill={palette.accent} opacity="0.38" />

                {/* Left Expressive Cartoon Eye with Rounded Eyelids */}
                <g
                  style={{
                    transformOrigin: '43px 57px',
                    transform: isBlinking ? 'scaleY(0.08)' : 'scaleY(1)',
                    transition: 'transform 100ms ease',
                  }}
                >
                  <ellipse
                    cx="43"
                    cy="57"
                    rx="11"
                    ry="12.5"
                    fill="#FAFAFC"
                    stroke="rgba(0,0,0,0.22)"
                    strokeWidth="1.5"
                  />
                  <g ref={leftPupilRef}>
                    <circle cx="43" cy="57" r="6.2" fill="#101016" />
                    <circle cx="40.5" cy="54" r="2.2" fill="#FFFFFF" />
                    <circle cx="45.5" cy="59.5" r="1" fill="#FFFFFF" opacity="0.8" />
                  </g>
                  {/* Soft lower eyelid curve */}
                  <path
                    d="M 32 63 Q 43 68 54 63"
                    fill="none"
                    stroke={palette.bodyMid}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>

                {/* Right Expressive Cartoon Eye (Winks on Click) */}
                <g
                  style={{
                    transformOrigin: '77px 57px',
                    transform: isBlinking || isWinking ? 'scaleY(0.08)' : 'scaleY(1)',
                    transition: 'transform 100ms ease',
                  }}
                >
                  <ellipse
                    cx="77"
                    cy="57"
                    rx="11"
                    ry="12.5"
                    fill="#FAFAFC"
                    stroke="rgba(0,0,0,0.22)"
                    strokeWidth="1.5"
                  />
                  <g ref={rightPupilRef}>
                    <circle cx="77" cy="57" r="6.2" fill="#101016" />
                    <circle cx="74.5" cy="54" r="2.2" fill="#FFFFFF" />
                    <circle cx="79.5" cy="59.5" r="1" fill="#FFFFFF" opacity="0.8" />
                  </g>
                  <path
                    d="M 66 63 Q 77 68 88 63"
                    fill="none"
                    stroke={palette.bodyMid}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>

                {/* Glossy Dark Rounded Nose */}
                <ellipse
                  cx="60"
                  cy="70"
                  rx="7.5"
                  ry="5.2"
                  fill={`url(#noseGrad-${uid})`}
                />
                <ellipse cx="57.5" cy="68.3" rx="2.3" ry="1.1" fill="rgba(255,255,255,0.65)" />

                {/* Cute Stitched Smile */}
                <path
                  d="M 52 78 Q 60 84 68 78"
                  fill="none"
                  stroke={palette.id === 'cream' ? '#4A3A2E' : 'rgba(255,255,255,0.75)'}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Minimal Floating Swatch Dock (4 tiny circular color dots) */}
      <div
        role="group"
        aria-label="Mascot palette switcher"
        className="pointer-events-auto mt-1.5 flex items-center gap-2 rounded-full border border-white/10 bg-[#0A0A0E]/80 px-2.5 py-1.5 backdrop-blur-md"
      >
        {PALETTES.map((item, idx) => {
          const active = idx === paletteIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setPaletteIdx(idx)}
              aria-label={`Switch mascot theme to ${item.name}`}
              title={item.name}
              className={`h-3 w-3 cursor-pointer rounded-full transition-transform duration-200 ${
                active
                  ? 'scale-125 ring-2 ring-white ring-offset-1 ring-offset-[#0A0A0E]'
                  : 'opacity-70 hover:scale-110 hover:opacity-100'
              }`}
              style={{ backgroundColor: item.dot }}
            />
          );
        })}
      </div>
    </div>
  );
}
