import { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import KineticText from '../ui/KineticText';
import { playGlassBlip } from '../../utils/soundFx';

const STACK_PILLS = [
  { label: 'Python', variant: 'crimson' },
  { label: 'ESP32', variant: 'obsidian' },
  { label: 'OpenCV', variant: 'offwhite' },
  { label: 'YOLOv8', variant: 'slate' },
  { label: 'React', variant: 'offwhite' },
  { label: 'Vite', variant: 'obsidian' },
  { label: 'Tailwind', variant: 'slate' },
  { label: 'GSAP', variant: 'crimson' },
  { label: 'Framer Motion', variant: 'obsidian' },
  { label: 'Node.js', variant: 'slate' },
  { label: 'C++', variant: 'offwhite' },
  { label: 'Arduino', variant: 'obsidian' },
  { label: 'MQTT', variant: 'slate' },
  { label: 'Linux', variant: 'crimson' },
  { label: 'GitHub', variant: 'obsidian' },
  { label: 'IoT', variant: 'crimson' },
  { label: 'AI / ML', variant: 'offwhite' },
  { label: 'Vercel', variant: 'slate' },
];

const VARIANT_STYLES = {
  offwhite:
    'bg-[#F2EFE9] text-[#050507] border-[#F2EFE9] shadow-[0_8px_24px_rgba(242,239,233,0.12)]',
  obsidian:
    'bg-[#0D0D12] text-[#F2EFE9] border-white/[0.14] shadow-[0_8px_24px_rgba(0,0,0,0.65)]',
  crimson:
    'bg-[#FF2A2A] text-white border-[#FF4D4D] shadow-[0_8px_26px_rgba(255,42,42,0.35)]',
  slate:
    'bg-[#1D1F27] text-[#E4E4E7] border-white/[0.18] shadow-[0_8px_24px_rgba(0,0,0,0.55)]',
};

export default function ToolsGravitySection() {
  const sectionRef = useRef(null);
  const arenaRef = useRef(null);
  const pillRefs = useRef([]);
  const [hasEntered, setHasEntered] = useState(false);
  const [dropKey, setDropKey] = useState(0);

  // Trigger physics drop when section scrolls into view
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Matter.js 2D Gravity + Mouse & Touch Drag-and-Throw
  useEffect(() => {
    if (!hasEntered) return undefined;

    const arena = arenaRef.current;
    if (!arena) return undefined;

    const { Engine, World, Bodies, Mouse, MouseConstraint, Runner } = Matter;
    const width = arena.clientWidth;
    const height = arena.clientHeight;

    const engine = Engine.create({
      gravity: { x: 0, y: 1.05, scale: 0.001 },
    });

    const wallThickness = 80;
    const floor = Bodies.rectangle(
      width / 2,
      height + wallThickness / 2,
      width + 200,
      wallThickness,
      { isStatic: true, restitution: 0.42 }
    );
    const leftWall = Bodies.rectangle(
      -wallThickness / 2,
      height / 2,
      wallThickness,
      height * 3,
      { isStatic: true }
    );
    const rightWall = Bodies.rectangle(
      width + wallThickness / 2,
      height / 2,
      wallThickness,
      height * 3,
      { isStatic: true }
    );

    World.add(engine.world, [floor, leftWall, rightWall]);

    const pillBodies = STACK_PILLS.map((_, idx) => {
      const el = pillRefs.current[idx];
      const w = el ? el.offsetWidth : 120;
      const h = el ? el.offsetHeight : 44;

      const cols = width < 640 ? 3 : 6;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const pad = Math.max(w / 2 + 12, 58);
      const usableW = Math.max(40, width - pad * 2);
      const baseX = pad + ((col + 0.5) / cols) * usableW;
      const jitterX = (Math.random() - 0.5) * Math.min(36, usableW / cols);
      const spawnX = Math.max(pad, Math.min(width - pad, baseX + jitterX));
      const rowStep = width < 640 ? 36 : 46;
      const spawnY = 26 + row * rowStep + (Math.random() - 0.5) * 8;

      const body = Bodies.rectangle(spawnX, spawnY, w, h, {
        chamfer: { radius: h / 2 },
        restitution: 0.48,
        friction: 0.28,
        frictionAir: 0.012,
        density: 0.002,
        angle: (Math.random() - 0.5) * 0.45,
      });

      return { body, w, h, el };
    });

    const ceiling = Bodies.rectangle(
      width / 2,
      -wallThickness / 2,
      width + 200,
      wallThickness,
      { isStatic: true }
    );

    World.add(engine.world, [
      ceiling,
      ...pillBodies.map((p) => p.body),
    ]);

    const mouse = Mouse.create(arena);
    mouse.element.removeEventListener('mousewheel', mouse.mousewheel);
    mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);
    mouse.element.removeEventListener('wheel', mouse.mousewheel);

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.22,
        render: { visible: false },
      },
    });
    World.add(engine.world, mouseConstraint);

    const runner = Runner.create();
    let rafId = null;
    let isRunning = false;

    const syncDom = () => {
      for (let i = 0; i < pillBodies.length; i += 1) {
        const { body, w, h, el } = pillBodies[i];
        if (!el) continue;
        const x = body.position.x - w / 2;
        const y = body.position.y - h / 2;
        el.style.opacity = '1';
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(3)}rad)`;
      }
      if (isRunning) {
        rafId = requestAnimationFrame(syncDom);
      }
    };

    const startPhysics = () => {
      if (isRunning) return;
      isRunning = true;
      Runner.run(runner, engine);
      rafId = requestAnimationFrame(syncDom);
    };

    const stopPhysics = () => {
      if (!isRunning) return;
      isRunning = false;
      Runner.stop(runner);
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    startPhysics();

    const visObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startPhysics();
        } else {
          stopPhysics();
        }
      },
      { threshold: 0.02 }
    );
    visObserver.observe(arena);

    return () => {
      visObserver.disconnect();
      stopPhysics();
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [hasEntered, dropKey]);

  return (
    <section
      id="stack"
      ref={sectionRef}
      aria-labelledby="tools-gravity-heading"
      style={{ touchAction: 'pan-y' }}
      className="relative z-20 bg-[#050507] px-5 py-16 text-[#F2EFE9] sm:px-10 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading with Thin Crimson Vertical Bar */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="h-10 w-1 rounded-full bg-[#FF2A2A] shadow-[0_0_16px_rgba(255,42,42,0.85)]"
            />
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93]">
                // INTERACTIVE ARSENAL
              </span>
              <h2
                id="tools-gravity-heading"
                className="mt-1 font-arch text-2xl font-bold uppercase tracking-[0.04em] text-[#F2EFE9] sm:text-4xl"
              >
                <KineticText>Tools &amp; Tech</KineticText>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E8E93] sm:inline">
              DRAG · THROW · BOUNCE
            </span>
            <button
              type="button"
              data-cursor="OPEN"
              onClick={() => {
                playGlassBlip();
                setDropKey((k) => k + 1);
              }}
              className="rounded-full border border-white/[0.14] bg-[#0C0C10] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2EFE9] transition-colors hover:border-[#FF2A2A] hover:text-white"
            >
              RE-DROP ↻
            </button>
          </div>
        </div>

        {/* 2D Physics Gravity Arena (touch-action: none for full touch + mouse support) */}
        <div
          ref={arenaRef}
          data-lenis-prevent
          data-cursor="DRAG"
          className="relative h-[62vh] max-h-[460px] min-h-[340px] w-full touch-none select-none overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08080C] shadow-[inset_0_0_80px_rgba(0,0,0,0.85)] cursor-grab active:cursor-grabbing md:h-[480px] md:max-h-none"
        >
          {/* Subtle architectural dot grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Physics-driven Stack Pills (pointer-events-none so Matter MouseConstraint handles drags cleanly) */}
          {STACK_PILLS.map((pill, idx) => (
            <div
              key={`${dropKey}-${pill.label}`}
              ref={(el) => {
                pillRefs.current[idx] = el;
              }}
              style={{ opacity: 0 }}
              className={`pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full border px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.05em] md:px-6 md:py-3 md:text-sm md:tracking-[0.06em] ${VARIANT_STYLES[pill.variant]}`}
            >
              {pill.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
