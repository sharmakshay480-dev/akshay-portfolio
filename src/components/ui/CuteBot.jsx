import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const HOVER_LINES = [
  'Hey!',
  'Checking my code?',
  'Click me!',
  'ESP32 is watching 👀',
];

const CLICK_LINES = [
  'Raksha Plus ready!',
  "Don't break the build",
  'Hire Akshay!',
  'Want a secret? Check the Lab!',
];

const SPARKS = [
  { angle: -140, dist: 38, color: '#FF2A2A' },
  { angle: -95, dist: 44, color: '#00E5FF' },
  { angle: -50, dist: 38, color: '#FFE600' },
  { angle: -15, dist: 42, color: '#FF2A2A' },
  { angle: 165, dist: 36, color: '#00E5FF' },
  { angle: 25, dist: 36, color: '#FFE600' },
];

export default function CuteBot() {
  const botRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  const isDraggingRef = useRef(false);
  const clickGlanceUntilRef = useRef(0);

  const [isHovered, setIsHovered] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [bubbleText, setBubbleText] = useState('');
  const [clickCount, setClickCount] = useState(0);
  const [hoverIdx, setHoverIdx] = useState(0);
  const [sparkKey, setSparkKey] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);

  // Periodic natural blink
  useEffect(() => {
    let timeoutId = null;
    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 2500;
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

  // Real-time cursor tracking + page click glance
  useEffect(() => {
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = null;

    const computeEyeOffset = (clientX, clientY) => {
      const el = botRef.current;
      if (!el) return { x: 0, y: 0 };
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (clientX - cx) / Math.max(180, window.innerWidth * 0.35);
      const dy = (clientY - cy) / Math.max(180, window.innerHeight * 0.35);
      return {
        x: Math.max(-1, Math.min(1, dx)) * 4.5,
        y: Math.max(-1, Math.min(1, dy)) * 3.2,
      };
    };

    const onMouseMove = (e) => {
      if (Date.now() < clickGlanceUntilRef.current) return;
      const offset = computeEyeOffset(e.clientX, e.clientY);
      target.x = offset.x;
      target.y = offset.y;
    };

    const onWindowClick = (e) => {
      const el = botRef.current;
      if (el && el.contains(e.target)) return;
      const offset = computeEyeOffset(e.clientX, e.clientY);
      target.x = offset.x * 1.2;
      target.y = offset.y * 1.2;
      clickGlanceUntilRef.current = Date.now() + 380;
      setPulseKey((k) => k + 1);
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;

      const transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;
      if (leftEyeRef.current) leftEyeRef.current.style.transform = transform;
      if (rightEyeRef.current) rightEyeRef.current.style.transform = transform;

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('click', onWindowClick, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onWindowClick);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    setBubbleText(HOVER_LINES[hoverIdx % HOVER_LINES.length]);
    setHoverIdx((i) => i + 1);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTimeout(() => {
      setBubbleText((prev) => (HOVER_LINES.includes(prev) ? '' : prev));
    }, 150);
  };

  const handleBotClick = () => {
    if (isDraggingRef.current) return;
    const nextLine = CLICK_LINES[clickCount % CLICK_LINES.length];
    setClickCount((c) => c + 1);
    setSparkKey((k) => k + 1);
    setBubbleText(nextLine);
    setTimeout(() => {
      setBubbleText((prev) => (prev === nextLine ? '' : prev));
    }, 2400);
  };

  return (
    <motion.div
      ref={botRef}
      drag
      dragElastic={0.25}
      dragTransition={{ bounceStiffness: 450, bounceDamping: 18 }}
      onDragStart={() => {
        isDraggingRef.current = true;
      }}
      onDragEnd={() => {
        setTimeout(() => {
          isDraggingRef.current = false;
        }, 80);
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleBotClick}
      whileHover={{ scale: 1.08, rotate: -4 }}
      whileTap={{ scale: 0.94 }}
      data-cursor="OPEN"
      aria-label="Interactive mini robot companion"
      className="fixed bottom-6 right-6 z-50 cursor-grab select-none active:cursor-grabbing"
    >
      {/* Speech Bubble */}
      <AnimatePresence>
        {bubbleText && (
          <motion.div
            key={bubbleText}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute -top-12 right-0 whitespace-nowrap rounded-full border border-white/15 bg-[#111118]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#F4F4F5] shadow-[0_10px_28px_rgba(0,0,0,0.75)] backdrop-blur-md"
          >
            {bubbleText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spark Particles on Click */}
      {sparkKey > 0 && (
        <div key={sparkKey} aria-hidden="true" className="pointer-events-none absolute inset-0">
          {SPARKS.map((s, idx) => {
            const rad = (s.angle * Math.PI) / 180;
            const tx = Math.cos(rad) * s.dist;
            const ty = Math.sin(rad) * s.dist;
            return (
              <motion.span
                key={idx}
                initial={{ x: 32, y: 32, scale: 1, opacity: 1 }}
                animate={{ x: 32 + tx, y: 32 + ty, scale: 0, opacity: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="absolute h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: s.color, boxShadow: `0 0 8px ${s.color}` }}
              />
            );
          })}
        </div>
      )}

      {/* Subtle Magnetic Pulse Ring on Page Click */}
      {pulseKey > 0 && (
        <motion.div
          key={`pulse-${pulseKey}`}
          aria-hidden="true"
          initial={{ scale: 0.85, opacity: 0.65 }}
          animate={{ scale: 1.55, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 rounded-2xl border border-[#00E5FF]/60"
        />
      )}

      {/* Bobbing + Spin/Jump Container */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          key={`jump-${clickCount}`}
          initial={clickCount > 0 ? { y: 0, rotate: 0 } : false}
          animate={clickCount > 0 ? { y: [0, -18, 0], rotate: [0, -10, 360] } : undefined}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#111118]/95 shadow-[0_14px_38px_rgba(0,0,0,0.85),0_0_24px_rgba(255,42,42,0.22)] backdrop-blur-md"
        >
          {/* Glowing Floating Antenna */}
          <motion.div
            animate={{ y: [0, -2.5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 flex-col items-center"
          >
            <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
            <span className="h-2 w-[2px] bg-white/30" />
          </motion.div>

          {/* Side Ear Pods */}
          <span className="absolute -left-1.5 top-1/2 h-5 w-1.5 -translate-y-1/2 rounded-l-full bg-[#FF2A2A]" />
          <span className="absolute -right-1.5 top-1/2 h-5 w-1.5 -translate-y-1/2 rounded-r-full bg-[#00E5FF]" />

          {/* Visor Screen */}
          <div className="relative flex h-10 w-12 items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-white/10 bg-[#050508] shadow-inner">
            {/* Subtle Visor Glare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -top-3 h-6 w-14 -rotate-12 bg-white/[0.06]"
            />

            {/* Left Eye */}
            <div
              className="flex h-4 w-3.5 items-center justify-center"
              style={{
                transform: isBlinking ? 'scaleY(0.1)' : 'scaleY(1)',
                transition: 'transform 100ms ease',
              }}
            >
              <div
                ref={leftEyeRef}
                className="h-2.5 w-2.5 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF] will-change-transform"
              />
            </div>

            {/* Right Eye */}
            <div
              className="flex h-4 w-3.5 items-center justify-center"
              style={{
                transform: isBlinking ? 'scaleY(0.1)' : 'scaleY(1)',
                transition: 'transform 100ms ease',
              }}
            >
              <div
                ref={rightEyeRef}
                className="h-2.5 w-2.5 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF] will-change-transform"
              />
            </div>

            {/* Rosy Blush Cheeks on Hover */}
            <span
              aria-hidden="true"
              className={`absolute bottom-1 left-1.5 h-1.5 w-2.5 rounded-full bg-[#FF2A2A] blur-[2px] transition-opacity duration-200 ${
                isHovered ? 'opacity-80' : 'opacity-0'
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute bottom-1 right-1.5 h-1.5 w-2.5 rounded-full bg-[#FF2A2A] blur-[2px] transition-opacity duration-200 ${
                isHovered ? 'opacity-80' : 'opacity-0'
              }`}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
