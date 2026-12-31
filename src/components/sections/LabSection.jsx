import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LAB_FILES = [
  {
    id: 'bennett-win',
    code: 'FILE-01 // IDEATHON',
    title: 'Bennett University Ideathon',
    badge: 'WINNER',
    startX: -65,
    startY: 110,
    startRot: -18,
    endRot: -2.4,
    notes:
      'Built and pitched end-to-end AI + embedded architecture under tight sprint constraints, securing 1st-tier podium recognition.',
    meta: '2025 · HARDWARE + AI PITCH',
  },
  {
    id: 'gvm-win',
    code: 'FILE-02 // SPRINT',
    title: 'GVM College Hackathon',
    badge: 'WINNER',
    startX: -20,
    startY: 150,
    startRot: 14,
    endRot: 1.9,
    notes:
      '24-hour rapid full-stack + IoT prototype build delivering live sensor telemetry and actionable edge alerts.',
    meta: '2025 · 24H RAPID BUILD',
  },
  {
    id: 'codeword-codex',
    code: 'FILE-03 // ARENA',
    title: 'CodeWord 2.0 & CodeX 3.0',
    badge: 'TOP 7 / TOP 10',
    startX: 25,
    startY: 130,
    startRot: -14,
    endRot: -1.4,
    notes:
      'Ranked Top 7 in CodeWord 2.0 and Top 10 in CodeX 3.0 among competing engineering teams for product execution.',
    meta: '2025 · COMPETITIVE BUILDS',
  },
  {
    id: 'esp32-pi-notes',
    code: 'FILE-04 // BENCH NOTES',
    title: 'ESP32 & Raspberry Pi Notes',
    badge: 'R&D LOGS',
    startX: 65,
    startY: 115,
    startRot: 19,
    endRot: 2.3,
    notes:
      'ESP-NOW V2V dense-fog packet hopping, EAR drowsiness inference on Pi 4B, and SIH 2026 Internal Top 45 validation.',
    meta: '2026 · EDGE HARDWARE LAB',
  },
];

const TAPE_TEXT =
  'TOP SECRET // EXPERIMENTS & LAB // TOP SECRET // EXPERIMENTS & LAB // TOP SECRET // EXPERIMENTS & LAB // ';

function MatrixRainCanvas({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const chars =
      'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01011001';
    const fontSize = 15;
    let columns = 0;
    let drops = [];
    let rafId = null;
    let lastTime = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      columns = Math.ceil(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -30));
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (timestamp) => {
      if (timestamp - lastTime > 42) {
        lastTime = timestamp;
        ctx.fillStyle = 'rgba(5, 5, 7, 0.14)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

        for (let i = 0; i < drops.length; i += 1) {
          const text = chars[Math.floor(Math.random() * chars.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;

          ctx.fillStyle = drops[i] % 7 === 0 ? '#B7FFCA' : '#00FF41';
          ctx.fillText(text, x, y);

          if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i] += 1;
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full opacity-60" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 1px, transparent 1px, transparent 3px)',
        }}
      />
    </div>
  );
}

export default function LabSection() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [matrixMode, setMatrixMode] = useState(false);

  // Pinned / Scrubbed 3D Polaroid Desk Drift
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=105%',
          pin: true,
          scrub: 1.1,
          anticipatePin: 1,
        },
      });

      LAB_FILES.forEach((file, idx) => {
        const card = cardRefs.current[idx];
        if (!card) return;
        tl.fromTo(
          card,
          {
            x: file.startX,
            y: file.startY,
            rotateZ: file.startRot,
            scale: 0.85,
            opacity: 0.2,
          },
          {
            x: 0,
            y: 0,
            rotateZ: file.endRot,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
          },
          idx * 0.08
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="lab"
      ref={sectionRef}
      aria-labelledby="lab-heading"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#050507] px-6 py-24 text-[#F4F4F5] sm:px-10"
    >
      <style>{`
        @keyframes cautionScrollLeft {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes cautionScrollRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .tape-track-left {
          animation: cautionScrollLeft 24s linear infinite;
        }
        .tape-track-right {
          animation: cautionScrollRight 28s linear infinite;
        }
      `}</style>

      {/* Live HTML5 Canvas Matrix Rain VFX */}
      <MatrixRainCanvas active={matrixMode} />

      {/* Diagonal & Horizontal Caution Tape Bands */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <div
          className="absolute left-[-5%] top-8 w-[110%] overflow-hidden border-y-2 border-black bg-[#FFE600] py-1.5 text-black shadow-lg"
          style={{ opacity: matrixMode ? 0.16 : 0.28 }}
        >
          <div className="tape-track-left flex w-max whitespace-nowrap font-mono text-xs font-extrabold uppercase tracking-[0.2em]">
            <span>{TAPE_TEXT}</span>
            <span>{TAPE_TEXT}</span>
          </div>
        </div>

        <div
          className="absolute left-[-10%] top-[46%] w-[120%] -rotate-3 overflow-hidden border-y-2 border-black bg-[#FFE600] py-1.5 text-black shadow-lg"
          style={{ opacity: matrixMode ? 0.12 : 0.2 }}
        >
          <div className="tape-track-right flex w-max whitespace-nowrap font-mono text-xs font-extrabold uppercase tracking-[0.2em]">
            <span>{TAPE_TEXT}</span>
            <span>{TAPE_TEXT}</span>
          </div>
        </div>

        <div
          className="absolute bottom-8 left-[-5%] w-[110%] overflow-hidden border-y-2 border-black bg-[#FFE600] py-1.5 text-black shadow-lg"
          style={{ opacity: matrixMode ? 0.16 : 0.26 }}
        >
          <div className="tape-track-left flex w-max whitespace-nowrap font-mono text-xs font-extrabold uppercase tracking-[0.2em]">
            <span>{TAPE_TEXT}</span>
            <span>{TAPE_TEXT}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 mx-auto w-full max-w-6xl">
        <div className="mb-12 flex flex-col items-center text-center">
          <span
            className={`mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] ${
              matrixMode ? 'text-[#00FF41]' : 'text-[#FFE600]'
            }`}
          >
            // TOP SECRET // R&amp;D ARCHIVE
          </span>

          <h2
            id="lab-heading"
            className="font-poster text-5xl uppercase leading-[0.9] tracking-[0.01em] text-white sm:text-6xl md:text-7xl"
          >
            My{' '}
            <span className="font-editorial font-normal lowercase italic text-[#FFE600]">
              secret
            </span>{' '}
            projects.
          </h2>

          <p className="mt-4 max-w-xl font-sans text-base text-[#8E8E93]">
            Hackathon sprints, late-night hardware bench logs, and prototypes tossed onto the lab desk.
          </p>

          {/* Interactive MATRIX MODE Toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={matrixMode}
            data-cursor="OPEN"
            onClick={() => setMatrixMode((prev) => !prev)}
            className={`mt-6 inline-flex items-center gap-3 rounded-full border px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
              matrixMode
                ? 'border-[#00FF41]/70 bg-[#00FF41]/15 text-[#00FF41] shadow-[0_0_28px_rgba(0,255,65,0.28)]'
                : 'border-[#FFE600]/40 bg-[#111115]/90 text-[#FFE600] hover:border-[#FFE600]'
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                matrixMode
                  ? 'bg-[#00FF41] shadow-[0_0_10px_#00FF41]'
                  : 'bg-[#FFE600] shadow-[0_0_8px_#FFE600]'
              }`}
            />
            <span>MATRIX MODE: {matrixMode ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Tilted Polaroid / Lab-File Cards */}
        <div
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4"
          style={{ perspective: '1200px' }}
        >
          {LAB_FILES.map((file, idx) => (
            <article
              key={file.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              data-cursor="VIEW"
              className={`group flex flex-col justify-between rounded-xl border p-5 backdrop-blur-md transition-[border-color,box-shadow] duration-300 will-change-transform ${
                matrixMode
                  ? 'border-[#00FF41]/35 bg-[#071109]/85 hover:border-[#00FF41] hover:shadow-[0_0_30px_rgba(0,255,65,0.2)]'
                  : 'border-white/[0.12] bg-[#111115]/95 hover:border-[#FFE600]/60 hover:shadow-[0_18px_40px_rgba(0,0,0,0.7)]'
              }`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] tracking-[0.16em] ${
                      matrixMode ? 'text-[#00FF41]' : 'text-[#FFE600]'
                    }`}
                  >
                    {file.code}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.1em] ${
                      matrixMode
                        ? 'border border-[#00FF41]/40 bg-[#00FF41]/10 text-[#00FF41]'
                        : 'border border-[#FFE600]/30 bg-[#FFE600]/10 text-[#FFE600]'
                    }`}
                  >
                    {file.badge}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold leading-snug text-white">
                  {file.title}
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-[#A1A1AA]">
                  {file.notes}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E8E93]">
                {file.meta}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
