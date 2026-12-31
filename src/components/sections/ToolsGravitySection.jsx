import { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import KineticText from '../ui/KineticText';

const STACK_PILLS = [
  { label: 'Python', variant: 'crimson' },
  { label: 'ESP32', variant: 'obsidian' },
  { label: 'Raspberry Pi 4B', variant: 'white' },
  { label: 'OpenCV', variant: 'purple' },
  { label: 'YOLOv8', variant: 'crimson' },
  { label: 'React', variant: 'white' },
  { label: 'Vite', variant: 'purple' },
  { label: 'Tailwind CSS', variant: 'obsidian' },
  { label: 'GSAP', variant: 'crimson' },
  { label: 'Framer Motion', variant: 'purple' },
  { label: 'Node.js', variant: 'obsidian' },
  { label: 'C++', variant: 'white' },
  { label: 'GitHub', variant: 'obsidian' },
  { label: 'Arduino', variant: 'purple' },
  { label: 'MQTT', variant: 'white' },
  { label: 'Linux', variant: 'crimson' },
  { label: 'Figma', variant: 'purple' },
  { label: 'IoT', variant: 'crimson' },
  { label: 'AI / ML', variant: 'white' },
  { label: 'Vercel', variant: 'obsidian' },
];

const VARIANT_STYLES = {
  white: 'bg-[#F4F4F5] text-[#050507] border-white shadow-[0_8px_24px_rgba(255,255,255,0.12)]',
  obsidian: 'bg-[#14141A] text-[#F4F4F5] border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.65)]',
  crimson: 'bg-[#FF2A2A] text-white border-[#FF5252] shadow-[0_8px_26px_rgba(255,42,42,0.35)]',
  purple: 'bg-[#7C3AED] text-white border-[#9F67FF] shadow-[0_8px_26px_rgba(124,58,237,0.35)]',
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

  // Matter.js 2D Gravity + Grab/Drag/Throw Physics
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
      { isStatic: true, restitution: 0.4 }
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

    // Measure actual DOM pill dimensions and create matching physics bodies
    const pillBodies = STACK_PILLS.map((_, idx) => {
      const el = pillRefs.current[idx];
      const w = el ? el.offsetWidth : 120;
      const h = el ? el.offsetHeight : 44;

      const pad = Math.max(w / 2 + 16, 60);
      const spawnX = pad + Math.random() * Math.max(40, width - pad * 2);
      const spawnY = -40 - idx * 38;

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

    World.add(
      engine.world,
      pillBodies.map((p) => p.body)
    );

    // Add top ceiling once pills have fallen in so thrown pills stay inside the box
    const ceilingTimer = setTimeout(() => {
      const ceiling = Bodies.rectangle(
        width / 2,
        -wallThickness / 2,
        width + 200,
        wallThickness,
        { isStatic: true }
      );
      World.add(engine.world, ceiling);
    }, 1800);

    // Mouse & Touch drag-and-throw constraint
    const mouse = Mouse.create(arena);
    // Prevent Matter.js from hijacking page wheel scroll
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
    Runner.run(runner, engine);

    let rafId = null;
    const syncDom = () => {
      for (let i = 0; i < pillBodies.length; i += 1) {
        const { body, w, h, el } = pillBodies[i];
        if (!el) continue;
        const x = body.position.x - w / 2;
        const y = body.position.y - h / 2;
        el.style.opacity = '1';
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(3)}rad)`;
      }
      rafId = requestAnimationFrame(syncDom);
    };

    rafId = requestAnimationFrame(syncDom);

    return () => {
      clearTimeout(ceilingTimer);
      if (rafId) cancelAnimationFrame(rafId);
      Runner.stop(runner);
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [hasEntered, dropKey]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="tools-gravity-heading"
      className="relative bg-[#050507] px-6 py-20 text-[#F4F4F5] sm:px-10 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading with Thin Vertical Accent Bar */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="h-10 w-1 rounded-full bg-[#FF2A2A] shadow-[0_0_16px_rgba(255,42,42,0.85)]"
            />
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8E8E93]">
                // INTERACTIVE ARSENAL
              </span>
              <h2
                id="tools-gravity-heading"
                className="mt-1 font-arch text-2xl font-bold uppercase tracking-[0.04em] text-[#F4F4F5] sm:text-4xl"
              >
                <KineticText>Tools &amp; Tech</KineticText>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E8E93] sm:inline">
              GRAB · DRAG · THROW
            </span>
            <button
              type="button"
              data-cursor="OPEN"
              onClick={() => setDropKey((k) => k + 1)}
              className="rounded-full border border-white/[0.14] bg-[#111115] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4F4F5] transition-colors hover:border-[#FF2A2A] hover:text-white"
            >
              RE-DROP ↻
            </button>
          </div>
        </div>

        {/* 2D Physics Gravity Arena */}
        <div
          ref={arenaRef}
          data-cursor="OPEN"
          className="relative h-[430px] w-full select-none overflow-hidden rounded-2xl border border-white/[0.08] bg-[#09090D] shadow-[inset_0_0_80px_rgba(0,0,0,0.85)] sm:h-[480px]"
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

          {/* Physics-driven Stack Pills */}
          {STACK_PILLS.map((pill, idx) => (
            <div
              key={`${dropKey}-${pill.label}`}
              ref={(el) => {
                pillRefs.current[idx] = el;
              }}
              style={{ opacity: 0 }}
              className={`absolute left-0 top-0 cursor-grab whitespace-nowrap rounded-full border px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.06em] active:cursor-grabbing sm:px-6 sm:py-3 sm:text-sm ${VARIANT_STYLES[pill.variant]}`}
            >
              {pill.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
