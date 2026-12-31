import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WORKFLOW_NODES = [
  {
    id: 'idea',
    label: 'Idea',
    tooltip: 'Spot real-world friction in mobility, retail, or agri-tech and map the constraints.',
  },
  {
    id: 'prototype',
    label: 'Prototype',
    tooltip: 'Wire ESP32 / Raspberry Pi hardware + edge AI models and validate fast in the lab.',
  },
  {
    id: 'ship',
    label: 'Ship it',
    tooltip: 'Wrap the system in a fast, intuitive React / Vite interface ready for real users.',
  },
];

export default function ImpactSection() {
  const sectionRef = useRef(null);
  const graphPathRef = useRef(null);
  const [count, setCount] = useState(0);
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle('blueprint-active', blueprintMode);
    return () => {
      document.documentElement.classList.remove('blueprint-active');
    };
  }, [blueprintMode]);

  useEffect(() => {
    const section = sectionRef.current;
    const path = graphPathRef.current;
    if (!section || !path) return undefined;

    const length = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          once: true,
        },
      });

      tl.to(counter, {
        value: 50000,
        duration: 1.8,
        ease: 'power3.out',
        onUpdate: () => {
          setCount(Math.round(counter.value));
        },
      }).to(
        path,
        {
          strokeDashoffset: 0,
          duration: 1.9,
          ease: 'power2.inOut',
        },
        0.1
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="impact-heading"
      className={`relative overflow-hidden px-6 py-24 text-[#F4F4F5] transition-colors duration-500 sm:px-10 md:py-32 ${
        blueprintMode ? 'bg-[#040812]' : 'bg-[#050507]'
      }`}
    >
      {/* Blueprint Wireframe Grid Overlay */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          blueprintMode ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(56, 189, 248, 0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.12) 1px, transparent 1px),
            linear-gradient(to right, rgba(56, 189, 248, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px, 80px 80px, 20px 20px, 20px 20px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Top Row: Animated Counter + Graph & Blueprint Toggle */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 1. Animated Counting Stat + Hand-Drawn SVG Line Graph */}
          <div
            className={`relative overflow-hidden rounded-2xl p-7 transition-all duration-500 sm:p-9 lg:col-span-8 ${
              blueprintMode
                ? 'border border-dashed border-sky-400/45 bg-sky-950/20'
                : 'border border-white/[0.08] bg-[#0B0B10]'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF2A2A]">
                  // HARYANA IDEATHON 2026
                </span>
                <div className="mt-3 flex items-baseline gap-2">
                  <span
                    className="font-poster tabular-nums leading-none tracking-[0.01em] text-white"
                    style={{ fontSize: 'clamp(3.6rem, 8vw, 6.2rem)' }}
                  >
                    {count.toLocaleString()}+
                  </span>
                </div>
                <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  Ideas competed at Haryana Ideathon —{' '}
                  <span className="text-[#F4F4F5]">2nd Place, ₹50K Prize</span> for Raksha Plus.
                </p>
              </div>

              <span className="rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4F4F5]">
                2ND PLACE · ₹50K PRIZE
              </span>
            </div>

            {/* Hand-Drawn Glowing Purple/Crimson SVG Line Graph */}
            <div className="mt-8 w-full">
              <svg
                viewBox="0 0 640 150"
                className="h-32 w-full overflow-visible sm:h-36"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="impactLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="55%" stopColor="#C026D3" />
                    <stop offset="100%" stopColor="#FF2A2A" />
                  </linearGradient>
                  <filter id="impactGlow" x="-10%" y="-30%" width="120%" height="160%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Subtle baseline */}
                <line
                  x1="0"
                  y1="132"
                  x2="640"
                  y2="132"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />

                {/* Self-drawing hand-drawn trajectory */}
                <path
                  ref={graphPathRef}
                  d="M 8 124 C 70 118, 105 94, 158 98 C 215 102, 245 64, 305 68 C 365 72, 410 38, 468 42 C 525 46, 565 18, 632 10"
                  fill="none"
                  stroke="url(#impactLineGrad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#impactGlow)"
                />
              </svg>
            </div>
          </div>

          {/* 2. Interactive Blueprint / Wireframe View Toggle */}
          <div
            className={`relative z-20 flex flex-col justify-between rounded-2xl p-7 transition-all duration-500 sm:p-9 lg:col-span-4 ${
              blueprintMode
                ? 'border border-dashed border-sky-400/55 bg-sky-950/25 shadow-[0_0_40px_rgba(56,189,248,0.12)]'
                : 'border border-white/[0.08] bg-[#0B0B10]'
            }`}
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8E8E93]">
                // STAGE VIEWPORT
              </span>
              <h2
                id="impact-heading"
                className="mt-2 font-arch text-xl font-bold uppercase tracking-[0.04em] text-white sm:text-2xl"
              >
                {blueprintMode ? 'Blueprint' : 'Cinematic'}
              </h2>
            </div>

            <div className="my-8 flex flex-col items-start gap-4">
              <button
                type="button"
                role="switch"
                aria-checked={blueprintMode}
                data-cursor="OPEN"
                onClick={() => setBlueprintMode((prev) => !prev)}
                className={`pointer-events-auto relative z-30 flex h-16 w-32 cursor-pointer items-center rounded-full border p-1.5 transition-all duration-300 ${
                  blueprintMode
                    ? 'border-sky-400 bg-sky-500/20 shadow-[0_0_30px_rgba(56,189,248,0.28)]'
                    : 'border-white/15 bg-[#16161D] shadow-inner'
                }`}
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full font-mono text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                    blueprintMode
                      ? 'translate-x-16 bg-sky-400 text-black shadow-[0_0_16px_rgba(56,189,248,0.8)]'
                      : 'translate-x-0 bg-[#FF2A2A] text-white shadow-[0_0_16px_rgba(255,42,42,0.65)]'
                  }`}
                >
                  {blueprintMode ? 'ON' : 'OFF'}
                </span>
              </button>

              <p className="font-mono text-xs tracking-[0.12em] text-[#8E8E93]">
                {blueprintMode ? '"System view."' : '"Stage view."'}
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E8E93]">
              {blueprintMode ? 'GRID: 20px / 80px' : 'STAGE: CINEMATIC'}
            </div>
          </div>
        </div>

        {/* 3. Connected Process Flowchart (How I Work) */}
        <div
          className={`mt-8 rounded-2xl p-7 transition-all duration-500 sm:p-9 ${
            blueprintMode
              ? 'border border-dashed border-sky-400/45 bg-sky-950/20'
              : 'border border-white/[0.08] bg-[#0B0B10]'
          }`}
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF2A2A]">
                // HOW I WORK
              </span>
              <h3 className="mt-1 font-arch text-lg font-bold uppercase tracking-[0.05em] text-white sm:text-xl">
                Idea to Hardware &amp; Production
              </h3>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E8E93]">
              HOVER A NODE TO INSPECT
            </span>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            {WORKFLOW_NODES.map((node, idx) => {
              const isHovered = hoveredNode === node.id;
              const highlightConnector =
                hoveredNode === node.id ||
                hoveredNode === WORKFLOW_NODES[idx + 1]?.id;

              return (
                <div key={node.id} className="flex w-full flex-col items-center md:w-auto md:flex-1 md:flex-row">
                  {/* Node Pill */}
                  <div className="relative flex w-full flex-col items-center md:w-auto">
                    <button
                      type="button"
                      data-cursor="VIEW"
                      onMouseEnter={() => setHoveredNode(node.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      onFocus={() => setHoveredNode(node.id)}
                      onBlur={() => setHoveredNode(null)}
                      className={`w-full rounded-full border px-8 py-4 font-arch text-sm font-bold uppercase tracking-[0.08em] transition-all duration-300 md:w-auto ${
                        isHovered
                          ? 'scale-105 border-[#FF2A2A] bg-[#FF2A2A] text-white shadow-[0_0_28px_rgba(255,42,42,0.45)]'
                          : blueprintMode
                            ? 'border-sky-400/50 bg-sky-950/40 text-sky-100'
                            : 'border-white/[0.14] bg-[#14141B] text-[#F4F4F5] hover:border-[#FF2A2A]/60'
                      }`}
                    >
                      {node.label}
                    </button>

                    {/* 1-Line Workflow Tooltip */}
                    <div
                      className={`mt-3 min-h-[2.5rem] max-w-xs text-center font-mono text-[11px] leading-relaxed transition-all duration-200 md:absolute md:top-full md:w-64 ${
                        isHovered
                          ? 'translate-y-0 opacity-100 text-[#F4F4F5]'
                          : 'pointer-events-none translate-y-1 opacity-0 md:opacity-0'
                      }`}
                    >
                      {node.tooltip}
                    </div>
                  </div>

                  {/* Animated Wavy SVG Connector */}
                  {idx < WORKFLOW_NODES.length - 1 && (
                    <div className="my-2 flex w-full flex-1 items-center justify-center px-3 md:my-0">
                      <svg
                        viewBox="0 0 140 28"
                        className="h-7 w-28 rotate-90 md:w-full md:rotate-0"
                        aria-hidden="true"
                      >
                        <path
                          d="M 4 14 Q 20 2, 36 14 T 68 14 T 100 14 T 132 14"
                          fill="none"
                          stroke={highlightConnector ? '#FF2A2A' : 'rgba(255,255,255,0.22)'}
                          strokeWidth={highlightConnector ? '2.8' : '1.8'}
                          strokeLinecap="round"
                          strokeDasharray="6 6"
                          className="transition-all duration-300"
                        />
                        <polygon
                          points="130,9 139,14 130,19"
                          fill={highlightConnector ? '#FF2A2A' : 'rgba(255,255,255,0.35)'}
                          className="transition-colors duration-300"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Reserve clean space for desktop tooltips */}
          <div className="hidden h-10 md:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
