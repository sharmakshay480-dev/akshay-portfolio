import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const EMOTES = ['✨', '♥', '👀', 'Yo!'];

export default function FluffyPet() {
  const canvasRef = useRef(null);
  const petWrapRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);

  const [isBlinking, setIsBlinking] = useState(false);
  const [emote, setEmote] = useState('');
  const [emoteKey, setEmoteKey] = useState(0);
  const [flipKey, setFlipKey] = useState(0);

  // Periodic natural blink
  useEffect(() => {
    let timeoutId = null;
    const scheduleBlink = () => {
      const delay = 2500 + Math.random() * 2600;
      timeoutId = setTimeout(() => {
        setIsBlinking(true);
        setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 145);
      }, delay);
    };
    scheduleBlink();
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // Main physics, glowing light trail, beacon & puff loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const pos = {
      x: Math.max(80, window.innerWidth - 110),
      y: Math.max(80, window.innerHeight - 110),
      vx: 0,
      vy: 0,
    };

    const target = { x: pos.x, y: pos.y };
    let beacon = null;
    const trail = [];
    const puffs = [];
    let rafId = null;
    let time = 0;

    const spawnPuff = (x, y, count = 7) => {
      const symbols = ['★', '♥', '✦'];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 1.4 + Math.random() * 2.2;
        puffs.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          alpha: 1,
          size: 10 + Math.random() * 5,
          symbol: symbols[i % symbols.length],
          color: i % 2 === 0 ? '#FFE600' : '#FF5C8A',
        });
      }
    };

    const onMouseMove = (e) => {
      // Gently follow cursor with a tiny playful offset so it doesn't sit under the pointer
      target.x = e.clientX + 24;
      target.y = e.clientY + 24;
    };

    const onPointerDown = (e) => {
      if (petWrapRef.current && petWrapRef.current.contains(e.target)) return;
      target.x = e.clientX;
      target.y = e.clientY;
      beacon = { x: e.clientX, y: e.clientY, pulse: 0 };
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    const tick = () => {
      time += 0.05;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spring-lerp toward target
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      const dist = Math.hypot(dx, dy);

      pos.vx = pos.vx * 0.78 + dx * 0.032;
      pos.vy = pos.vy * 0.78 + dy * 0.032;
      pos.x += pos.vx;
      pos.y += pos.vy;

      const speed = Math.hypot(pos.vx, pos.vy);

      // Catch beacon when creature arrives
      if (beacon) {
        beacon.pulse += 0.12;
        const bDist = Math.hypot(beacon.x - pos.x, beacon.y - pos.y);
        if (bDist < 24) {
          spawnPuff(beacon.x, beacon.y, 8);
          beacon = null;
        } else {
          // Draw glowing beacon spark
          const r = 6 + Math.sin(beacon.pulse) * 2.5;
          ctx.save();
          ctx.beginPath();
          ctx.arc(beacon.x, beacon.y, r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 240, 190, 0.9)';
          ctx.shadowColor = '#FFE600';
          ctx.shadowBlur = 18;
          ctx.fill();
          ctx.restore();
        }
      }

      // Record glowing ribbon trail when moving
      if (speed > 0.35 || trail.length > 0) {
        if (speed > 0.35) {
          trail.push({ x: pos.x, y: pos.y, alpha: 0.75 });
          if (trail.length > 28) trail.shift();
        }
        for (let i = trail.length - 1; i >= 0; i -= 1) {
          trail[i].alpha -= 0.025;
          if (trail[i].alpha <= 0) trail.splice(i, 1);
        }

        if (trail.length > 1) {
          for (let i = 1; i < trail.length; i += 1) {
            const prev = trail[i - 1];
            const curr = trail[i];
            const ratio = i / trail.length;
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.strokeStyle = `rgba(255, 236, 179, ${(curr.alpha * ratio * 0.55).toFixed(3)})`;
            ctx.lineWidth = Math.max(1.5, ratio * 7);
            ctx.lineCap = 'round';
            ctx.shadowColor = 'rgba(255, 190, 120, 0.65)';
            ctx.shadowBlur = 12;
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
        }
      }

      // Update & draw heart/star puff particles
      for (let i = puffs.length - 1; i >= 0; i -= 1) {
        const p = puffs[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.024;
        if (p.alpha <= 0) {
          puffs.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.font = `${p.size}px sans-serif`;
        ctx.fillStyle = p.color;
        ctx.fillText(p.symbol, p.x, p.y);
        ctx.restore();
      }

      // Apply squash, stretch, float & tilt to the fluffy SVG wrapper
      if (petWrapRef.current) {
        const idleFloatY = speed < 0.6 ? Math.sin(time) * 5 : 0;
        const stretch = Math.min(0.2, speed * 0.015);
        const scaleX = 1 + stretch;
        const scaleY = 1 - stretch * 0.65;
        const tiltDeg = Math.max(-18, Math.min(18, pos.vx * 1.4));

        petWrapRef.current.style.transform = `translate3d(${(pos.x - 36).toFixed(1)}px, ${(pos.y - 36 + idleFloatY).toFixed(1)}px, 0) rotate(${tiltDeg.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      }

      // Look direction for glossy eyes
      const lookX = dist > 2 ? Math.max(-1, Math.min(1, dx / 120)) * 2.4 : Math.sin(time * 0.45) * 1.4;
      const lookY = dist > 2 ? Math.max(-1, Math.min(1, dy / 120)) * 1.8 : 0;
      const eyeTransform = `translate3d(${lookX.toFixed(2)}px, ${lookY.toFixed(2)}px, 0)`;
      if (leftPupilRef.current) leftPupilRef.current.style.transform = eyeTransform;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = eyeTransform;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointerdown', onPointerDown);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePetClick = (e) => {
    e.stopPropagation();
    const nextEmote = EMOTES[emoteKey % EMOTES.length];
    setEmote(nextEmote);
    setEmoteKey((k) => k + 1);
    setFlipKey((k) => k + 1);
    setTimeout(() => {
      setEmote((prev) => (prev === nextEmote ? '' : prev));
    }, 1400);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Glowing Light Trail + Beacon + Puff Canvas */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* Roaming Fluffy Cartoon Creature */}
      <div
        ref={petWrapRef}
        onClick={handlePetClick}
        role="button"
        tabIndex={0}
        aria-label="Fluffy spirit companion"
        data-cursor="OPEN"
        className="pointer-events-auto absolute left-0 top-0 h-[72px] w-[72px] cursor-pointer select-none will-change-transform"
      >
        {/* Floating Emote */}
        <AnimatePresence>
          {emote && (
            <motion.div
              key={`emote-${emoteKey}`}
              initial={{ opacity: 0, y: 6, scale: 0.7 }}
              animate={{ opacity: 1, y: -14, scale: 1.05 }}
              exit={{ opacity: 0, y: -24, scale: 0.85 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-[#111118]/90 px-2.5 py-0.5 font-mono text-xs font-bold text-[#FFF9F0] shadow-lg"
            >
              {emote}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          key={`flip-${flipKey}`}
          initial={flipKey > 0 ? { rotate: 0, scale: 1 } : false}
          animate={
            flipKey > 0
              ? { rotate: [0, -14, 360], scale: [1, 1.2, 0.92, 1] }
              : undefined
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full"
        >
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full overflow-visible"
            style={{ filter: 'drop-shadow(0 0 16px rgba(255, 244, 214, 0.38))' }}
          >
            {/* Tiny Floating Stubby Wings / Paws */}
            <ellipse cx="14" cy="56" rx="8" ry="5.5" fill="#FFF7EB" transform="rotate(-18 14 56)" />
            <ellipse cx="86" cy="56" rx="8" ry="5.5" fill="#FFF7EB" transform="rotate(18 86 56)" />

            {/* Fluffy Scalloped Cloud-Spirit Silhouette */}
            <path
              d="M 50 14
                 C 61 14, 68 20, 72 25
                 C 82 27, 88 36, 86 46
                 C 91 54, 88 67, 80 73
                 C 76 82, 65 86, 56 84
                 C 52 87, 48 87, 44 84
                 C 35 86, 24 82, 20 73
                 C 12 67, 9 54, 14 46
                 C 12 36, 18 27, 28 25
                 C 32 20, 39 14, 50 14 Z"
              fill="#FFF9F0"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="1.5"
            />

            {/* Rosy Cheeks */}
            <ellipse cx="29" cy="60" rx="6" ry="3.6" fill="#FF7A9A" opacity="0.55" />
            <ellipse cx="71" cy="60" rx="6" ry="3.6" fill="#FF7A9A" opacity="0.55" />

            {/* Expressive Glossy Cartoon Eyes */}
            <g
              style={{
                transformOrigin: '38px 49px',
                transform: isBlinking ? 'scaleY(0.08)' : 'scaleY(1)',
                transition: 'transform 100ms ease',
              }}
            >
              <circle cx="38" cy="49" r="7" fill="#181822" />
              <g ref={leftPupilRef}>
                <circle cx="36" cy="46.5" r="2.5" fill="#FFFFFF" />
                <circle cx="40.5" cy="51.5" r="1.1" fill="#FFFFFF" opacity="0.8" />
              </g>
            </g>

            <g
              style={{
                transformOrigin: '62px 49px',
                transform: isBlinking ? 'scaleY(0.08)' : 'scaleY(1)',
                transition: 'transform 100ms ease',
              }}
            >
              <circle cx="62" cy="49" r="7" fill="#181822" />
              <g ref={rightPupilRef}>
                <circle cx="60" cy="46.5" r="2.5" fill="#FFFFFF" />
                <circle cx="64.5" cy="51.5" r="1.1" fill="#FFFFFF" opacity="0.8" />
              </g>
            </g>

            {/* Tiny Cute Smile */}
            <path
              d="M 46 60 Q 50 64 54 60"
              fill="none"
              stroke="#272734"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
