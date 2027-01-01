import { useEffect, useState } from 'react';
import { playGlassBlip } from '../../utils/soundFx';

const HIGHLIGHTS = [
  {
    title: 'Haryana Ideathon 2026',
    detail: '2nd Place (₹50K Prize) — Raksha Plus',
  },
  {
    title: 'AIC IIT Delhi Sonipat',
    detail: 'Hardware Prototyping & Lab Access',
  },
  {
    title: '2026 Hackathon Track',
    detail: 'GVM College Winner (Sonipat) · CodeWord 2.0 Top 7 · CodeX 3.0 Top 10 · SIH 2026 Top 45',
  },
];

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
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle('blueprint-active', blueprintMode);
    return () => {
      document.documentElement.classList.remove('blueprint-active');
    };
  }, [blueprintMode]);

  return (
    <section
      aria-labelledby="impact-heading"
      className={`relative overflow-hidden px-6 py-24 text-[#F4F4F5] transition-colors duration-500 sm:px-10 md:py-28 ${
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
        {/* Clean Minimal Editorial Strip + Viewport Toggle */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div
            className={`flex flex-col justify-between rounded-2xl p-7 transition-all duration-500 sm:p-9 lg:col-span-8 ${
              blueprintMode
                ? 'border border-dashed border-sky-400/45 bg-sky-950/20'
                : 'border border-white/[0.08] bg-[#0B0B10]'
            }`}
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF2A2A]">
                // RECOGNITION &amp; LAB ACCESS
              </span>
              <h2
                id="impact-heading"
                className="mt-2 font-arch text-xl font-bold uppercase tracking-[0.04em] text-white sm:text-2xl"
              >
                Verified Milestones
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
              {HIGHLIGHTS.map((item) => (
                <div key={item.title}>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4F4F5]">
                    {item.title}
                  </p>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#8E8E93]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Blueprint / Stage View Toggle */}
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
              <p className="mt-2 font-arch text-xl font-bold uppercase tracking-[0.04em] text-white sm:text-2xl">
                {blueprintMode ? 'Blueprint' : 'Cinematic'}
              </p>
            </div>

            <div className="my-6 flex items-center justify-between gap-4">
              <button
                type="button"
                role="switch"
                aria-checked={blueprintMode}
                data-cursor="OPEN"
                onClick={() => {
                  playGlassBlip();
                  setBlueprintMode((prev) => !prev);
                }}
                className={`pointer-events-auto relative z-30 flex h-14 w-28 cursor-pointer items-center rounded-full border p-1.5 transition-all duration-300 ${
                  blueprintMode
                    ? 'border-sky-400 bg-sky-500/20 shadow-[0_0_28px_rgba(56,189,248,0.28)]'
                    : 'border-white/15 bg-[#16161D] shadow-inner'
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-mono text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                    blueprintMode
                      ? 'translate-x-14 bg-sky-400 text-black shadow-[0_0_16px_rgba(56,189,248,0.8)]'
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

        {/* Connected Process Flowchart (How I Work) */}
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

          <div className="hidden h-10 md:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
