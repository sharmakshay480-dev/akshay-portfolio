import { useEffect, useRef, useState } from 'react';

const LAB_FILES = [
  {
    id: 'bennett-win',
    code: 'FILE-01 // IDEATHON',
    title: 'Bennett University Ideathon',
    badge: 'WINNER',
    tilt: '-2.2deg',
    notes:
      'Built and pitched end-to-end AI + embedded architecture under tight sprint constraints, securing 1st-tier podium recognition.',
    meta: '2025 · HARDWARE + AI PITCH',
  },
  {
    id: 'gvm-win',
    code: 'FILE-02 // SPRINT',
    title: 'GVM College Hackathon',
    badge: 'WINNER',
    tilt: '1.8deg',
    notes:
      '24-hour rapid full-stack + IoT prototype build delivering live sensor telemetry and actionable edge alerts.',
    meta: '2025 · 24H RAPID BUILD',
  },
  {
    id: 'codeword-codex',
    code: 'FILE-03 // ARENA',
    title: 'CodeWord 2.0 & CodeX 3.0',
    badge: 'TOP 7 / TOP 10',
    tilt: '-1.3deg',
    notes:
      'Ranked Top 7 in CodeWord 2.0 and Top 10 in CodeX 3.0 among competing engineering teams for product execution.',
    meta: '2025 · COMPETITIVE BUILDS',
  },
  {
    id: 'esp32-pi-notes',
    code: 'FILE-04 // BENCH NOTES',
    title: 'ESP32 & Raspberry Pi Notes',
    badge: 'R&D LOGS',
    tilt: '2.1deg',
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
      <canvas ref={canvasRef} className="h-full w-full opacity-55" />
      {/* Subtle CRT scanlines */}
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
  const [matrixMode, setMatrixMode] = useState(false);

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="relative overflow-hidden bg-[#050507] px-6 py-28 text-[#F4F4F5] sm:px-10 md:py-36"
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
        {/* Horizontal Top Tape */}
        <div
          className="absolute left-[-5%] top-8 w-[110%] overflow-hidden border-y-2 border-black bg-[#FFE600] py-1.5 text-black shadow-lg"
          style={{ opacity: matrixMode ? 0.16 : 0.28 }}
        >
          <div className="tape-track-left flex w-max whitespace-nowrap font-mono text-xs font-extrabold uppercase tracking-[0.2em]">
            <span>{TAPE_TEXT}</span>
            <span>{TAPE_TEXT}</span>
          </div>
        </div>

        {/* Diagonal Cross Tape */}
        <div
          className="absolute left-[-10%] top-[46%] w-[120%] -rotate-3 overflow-hidden border-y-2 border-black bg-[#FFE600] py-1.5 text-black shadow-lg"
          style={{ opacity: matrixMode ? 0.12 : 0.2 }}
        >
          <div className="tape-track-right flex w-max whitespace-nowrap font-mono text-xs font-extrabold uppercase tracking-[0.2em]">
            <span>{TAPE_TEXT}</span>
            <span>{TAPE_TEXT}</span>
          </div>
        </div>

        {/* Horizontal Bottom Tape */}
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
      <div className="relative z-20 mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col items-center text-center">
          <span
            className={`mb-3 font-mono text-xs font-bold uppercase tracking-[0.24em] ${
              matrixMode ? 'text-[#00FF41]' : 'text-[#FFE600]'
            }`}
          >
            // TOP SECRET // R&amp;D ARCHIVE
          </span>

          <h2
            id="lab-heading"
            className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl"
          >
            My secret projects.
          </h2>

          <p className="mt-4 max-w-xl font-sans text-base text-[#8E8E93]">
            Hackathon sprints, late-night hardware bench logs, and prototypes before they go public.
          </p>

          {/* Interactive MATRIX MODE Toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={matrixMode}
            data-cursor="OPEN"
            onClick={() => setMatrixMode((prev) => !prev)}
            className={`mt-7 inline-flex items-center gap-3 rounded-full border px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] transition-all duration-300 ${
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
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {LAB_FILES.map((file) => (
            <article
              key={file.id}
              data-cursor="VIEW"
              style={{ transform: `rotate(${file.tilt})` }}
              className={`group flex flex-col justify-between rounded-xl border p-5 backdrop-blur-md transition-all duration-300 hover:!rotate-0 hover:-translate-y-2 ${
                matrixMode
                  ? 'border-[#00FF41]/35 bg-[#071109]/85 hover:border-[#00FF41] hover:shadow-[0_0_30px_rgba(0,255,65,0.18)]'
                  : 'border-white/[0.12] bg-[#111115]/95 hover:border-[#FFE600]/60 hover:shadow-[0_18px_40px_rgba(0,0,0,0.7)]'
              }`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] tracking-[0.14em] ${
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
