import { useEffect, useRef, useState } from 'react';

export default function FluffyPet() {
  const canvasRef = useRef(null);
  const petWrapRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Periodic natural blink (desktop only)
  useEffect(() => {
    if (!isDesktop) return undefined;
    let timeoutId = null;
    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 2600;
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
  }, [isDesktop]);

  // Lazy ~0.9s-lagging physics, glowing light trail, minimal target dot & puff loop (desktop only)
  useEffect(() => {
    if (!isDesktop) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      const dpr = 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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
    let lastDraw = 0;

    const spawnPuff = (x, y, count = 6) => {
      const symbols = ['★', '♥', '✦'];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 1.2 + Math.random() * 1.8;
        puffs.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.7,
          alpha: 1,
          size: 9 + Math.random() * 4,
          symbol: symbols[i % symbols.length],
          color: i % 2 === 0 ? '#FFE600' : '#FF5C8A',
        });
      }
    };

    const onMouseMove = (e) => {
      target.x = e.clientX + 28;
      target.y = e.clientY + 28;
    };

    const onPointerDown = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      beacon = { x: e.clientX, y: e.clientY, pulse: 0 };
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    const tick = (now = 0) => {
      rafId = requestAnimationFrame(tick);
      if (now - lastDraw < 32) return;
      lastDraw = now;

      time += 0.08;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Lazy ~0.8-1.0s spring-lerp lag toward cursor/click target
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      const dist = Math.hypot(dx, dy);

      pos.vx = pos.vx * 0.86 + dx * 0.0085;
      pos.vy = pos.vy * 0.86 + dy * 0.0085;
      pos.x += pos.vx;
      pos.y += pos.vy;

      const speed = Math.hypot(pos.vx, pos.vy);

      // Catch minimal glowing dot beacon when creature arrives
      if (beacon) {
        beacon.pulse += 0.14;
        const bDist = Math.hypot(beacon.x - pos.x, beacon.y - pos.y);
        if (bDist < 24) {
          spawnPuff(beacon.x, beacon.y, 7);
          beacon = null;
        } else {
          const r = 3.5 + Math.sin(beacon.pulse) * 1.4;
          ctx.beginPath();
          ctx.arc(beacon.x, beacon.y, r + 4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 42, 42, 0.28)';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(beacon.x, beacon.y, r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 244, 210, 0.95)';
          ctx.fill();
        }
      }

      // Fading glowing light trail
      if (speed > 0.35 || trail.length > 0) {
        if (speed > 0.35) {
          trail.push({ x: pos.x, y: pos.y, alpha: 0.72 });
          if (trail.length > 22) trail.shift();
        }
        for (let i = trail.length - 1; i >= 0; i -= 1) {
          trail[i].alpha -= 0.03;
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
            ctx.strokeStyle = `rgba(255, 236, 179, ${(curr.alpha * ratio * 0.5).toFixed(3)})`;
            ctx.lineWidth = Math.max(1.5, ratio * 5.5);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
        }
      }

      // Update & draw puff particles
      for (let i = puffs.length - 1; i >= 0; i -= 1) {
        const p = puffs[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.026;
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

      // Apply squash, stretch, float & tilt
      if (petWrapRef.current) {
        const idleFloatY = speed < 0.6 ? Math.sin(time) * 5 : 0;
        const stretch = Math.min(0.18, speed * 0.014);
        const scaleX = 1 + stretch;
        const scaleY = 1 - stretch * 0.6;
        const tiltDeg = Math.max(-16, Math.min(16, pos.vx * 1.4));

        petWrapRef.current.style.transform = `translate3d(${(pos.x - 34).toFixed(1)}px, ${(pos.y - 34 + idleFloatY).toFixed(1)}px, 0) rotate(${tiltDeg.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      }

      // Eye look direction
      const lookX =
        dist > 2 ? Math.max(-1, Math.min(1, dx / 120)) * 2.4 : Math.sin(time * 0.45) * 1.4;
      const lookY = dist > 2 ? Math.max(-1, Math.min(1, dy / 120)) * 1.8 : 0;
      const eyeTransform = `translate3d(${lookX.toFixed(2)}px, ${lookY.toFixed(2)}px, 0)`;
      if (leftPupilRef.current) leftPupilRef.current.style.transform = eyeTransform;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = eyeTransform;
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointerdown', onPointerDown);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isDesktop]);

  if (!isDesktop) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0A0A0E]/65 px-2.5 py-1 opacity-55"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF2A2A]" />
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#F2EFE9]/80">
          LIVE
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* Strictly pointer-events-none so all clicks pass cleanly through */}
      <div
        ref={petWrapRef}
        className="pointer-events-none absolute left-0 top-0 h-[68px] w-[68px] select-none will-change-transform"
        style={{ transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 244, 214, 0.24) 0%, transparent 70%)',
          }}
        />
        <svg
          viewBox="0 0 100 100"
          className="relative h-full w-full overflow-visible"
        >
          <ellipse cx="14" cy="56" rx="8" ry="5.5" fill="#FFF7EB" transform="rotate(-18 14 56)" />
          <ellipse cx="86" cy="56" rx="8" ry="5.5" fill="#FFF7EB" transform="rotate(18 86 56)" />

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

          <ellipse cx="29" cy="60" rx="6" ry="3.6" fill="#FF7A9A" opacity="0.55" />
          <ellipse cx="71" cy="60" rx="6" ry="3.6" fill="#FF7A9A" opacity="0.55" />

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

          <path
            d="M 46 60 Q 50 64 54 60"
            fill="none"
            stroke="#272734"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
