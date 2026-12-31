import React, { useState } from 'react';

const EXPERIMENTS = [
  {
    id: 'exp-01',
    code: 'EXP-01 // AUDIO-ML',
    title: 'Edge TinyML Wake-Word',
    status: 'PROTOTYPE',
    tilt: '-1.6deg',
    description:
      'Quantized 8-bit keyword spotting running on ESP32-S3 for hands-free cabin alerts in high-noise highway conditions.',
    metric: '18ms inference • 42KB RAM',
  },
  {
    id: 'exp-02',
    code: 'EXP-02 // RF-MESH',
    title: 'Sub-GHz LoRa Fog Relay',
    status: 'FIELD TEST',
    tilt: '1.4deg',
    description:
      'Zero-cellular V2V packet hopping across mountain hairpins to warn oncoming vehicles around blind curves.',
    metric: '1.8km range • 99.2% packet ACK',
  },
  {
    id: 'exp-03',
    code: 'EXP-03 // SHADER-UI',
    title: 'Magnetic Portal Distortion',
    status: 'SANDBOX',
    tilt: '-1.1deg',
    description:
      'Lightweight GLSL displacement & custom cursor physics experiments tuned for 120fps portfolio interactions.',
    metric: '0.4ms GPU frame • WebGL2',
  },
];

const TAPE_TEXT =
  'TOP SECRET // EXPERIMENTS & LAB   •   TOP SECRET // EXPERIMENTS & LAB   •   TOP SECRET // EXPERIMENTS & LAB   •   ';

const LabSection = () => {
  const [blueprintMode, setBlueprintMode] = useState(false);

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className={`lab-section ${blueprintMode ? 'lab-blueprint-active' : ''}`}
    >
      <style>{`
        .lab-section {
          position: relative;
          background-color: #050507;
          color: #f4f4f6;
          padding: 7rem 1.5rem;
          overflow: hidden;
          font-family: 'Space Grotesk', Inter, ui-sans-serif, system-ui, -apple-system, sans-serif;
          transition: background-color 0.35s ease;
        }

        .lab-section.lab-blueprint-active {
          background-color: #040911;
        }

        /* Subtle mono blueprint/matrix grid overlay */
        .lab-grid-overlay {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 2;
          opacity: 0;
          transition: opacity 0.4s ease;
          background-image:
            linear-gradient(to right, rgba(0, 255, 170, 0.11) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 255, 170, 0.11) 1px, transparent 1px),
            linear-gradient(to right, rgba(0, 255, 170, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 255, 170, 0.04) 1px, transparent 1px);
          background-size: 96px 96px, 96px 96px, 24px 24px, 24px 24px;
        }

        .lab-blueprint-active .lab-grid-overlay {
          opacity: 1;
        }

        /* Animated Yellow & Black Caution Tape */
        .caution-tape-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 1;
        }

        .caution-tape-strip {
          position: absolute;
          left: -10%;
          width: 120%;
          background: #FFE600;
          color: #09090b;
          border-top: 3px solid #09090b;
          border-bottom: 3px solid #09090b;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.65);
          padding: 0.45rem 0;
          overflow: hidden;
          white-space: nowrap;
          opacity: 0.22;
          transition: opacity 0.35s ease;
        }

        .lab-blueprint-active .caution-tape-strip {
          opacity: 0.12;
        }

        .caution-tape-strip--top {
          top: 14%;
          transform: rotate(-3.2deg);
        }

        .caution-tape-strip--bottom {
          bottom: 12%;
          transform: rotate(2.4deg);
        }

        .caution-tape-hazards {
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 14px,
            rgba(9, 9, 11, 0.12) 14px,
            rgba(9, 9, 11, 0.12) 28px
          );
        }

        .caution-tape-track {
          position: relative;
          display: inline-flex;
          width: max-content;
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
          font-weight: 800;
          font-size: 0.82rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          animation: tapeScrollLeft 26s linear infinite;
        }

        .caution-tape-strip--bottom .caution-tape-track {
          animation: tapeScrollRight 30s linear infinite;
        }

        @keyframes tapeScrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes tapeScrollRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        .lab-container {
          position: relative;
          z-index: 3;
          max-width: 1240px;
          margin: 0 auto;
        }

        .lab-top-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.5rem;
          margin-bottom: 3.5rem;
        }

        .lab-kicker {
          display: inline-block;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.78rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #FFE600;
          font-weight: 700;
          margin-bottom: 0.85rem;
        }

        .lab-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.25rem, 5vw, 4rem);
          font-weight: 800;
          line-height: 1.04;
          letter-spacing: -0.03em;
          color: #ffffff;
          margin: 0;
        }

        .lab-subtitle {
          color: #a1a1aa;
          font-size: 0.98rem;
          line-height: 1.6;
          max-width: 50ch;
          margin: 0.75rem 0 0;
        }

        .blueprint-toggle-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.75rem 1.2rem;
          border-radius: 10px;
          background: rgba(255, 230, 0, 0.08);
          border: 1px solid rgba(255, 230, 0, 0.35);
          color: #FFE600;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease;
        }

        .blueprint-toggle-btn:hover {
          background: rgba(255, 230, 0, 0.16);
          transform: translateY(-2px);
        }

        .lab-blueprint-active .blueprint-toggle-btn {
          background: rgba(0, 255, 170, 0.14);
          border-color: rgba(0, 255, 170, 0.6);
          color: #00ffaa;
          box-shadow: 0 0 24px rgba(0, 255, 170, 0.2);
        }

        .toggle-indicator {
          width: 9px;
          height: 9px;
          border-radius: 999px;
          background: #FFE600;
          box-shadow: 0 0 8px #FFE600;
          transition: background 0.25s ease, box-shadow 0.25s ease;
        }

        .lab-blueprint-active .toggle-indicator {
          background: #00ffaa;
          box-shadow: 0 0 10px #00ffaa;
        }

        .lab-blueprint-hud {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.72rem;
          letter-spacing: 0.12em;
          color: #00ffaa;
          margin-bottom: 1.5rem;
          padding: 0.45rem 0.75rem;
          border-left: 2px solid #00ffaa;
          background: rgba(0, 255, 170, 0.06);
          display: inline-block;
        }

        .lab-cards-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 1.75rem;
        }

        @media (min-width: 768px) {
          .lab-cards-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .lab-mini-card {
          position: relative;
          background: rgba(14, 14, 19, 0.92);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 14px;
          padding: 1.6rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.15rem;
          transform: rotate(var(--card-tilt, 0deg));
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.3s ease,
                      box-shadow 0.3s ease,
                      background 0.3s ease;
          backdrop-filter: blur(8px);
        }

        .lab-mini-card:hover {
          transform: rotate(0deg) translateY(-6px);
          border-color: rgba(255, 230, 0, 0.55);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.65),
                      0 0 24px rgba(255, 230, 0, 0.1);
        }

        .lab-blueprint-active .lab-mini-card {
          background: rgba(6, 14, 24, 0.86);
          border-color: rgba(0, 255, 170, 0.28);
          border-style: dashed;
        }

        .lab-blueprint-active .lab-mini-card:hover {
          border-color: rgba(0, 255, 170, 0.75);
          box-shadow: 0 0 26px rgba(0, 255, 170, 0.16);
        }

        .lab-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .lab-card-code {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          color: #FFE600;
        }

        .lab-blueprint-active .lab-card-code {
          color: #00ffaa;
        }

        .lab-card-status {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.64rem;
          letter-spacing: 0.1em;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          background: rgba(255, 230, 0, 0.12);
          color: #FFE600;
          border: 1px solid rgba(255, 230, 0, 0.28);
        }

        .lab-card-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.3rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0;
        }

        .lab-card-desc {
          font-size: 0.9rem;
          line-height: 1.55;
          color: #a1a1aa;
          margin: 0;
        }

        .lab-card-metric {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.74rem;
          color: #e4e4e7;
          padding-top: 0.85rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
      `}</style>

      {/* Caution Tape Background */}
      <div className="caution-tape-layer" aria-hidden="true">
        <div className="caution-tape-strip caution-tape-strip--top">
          <div className="caution-tape-hazards" />
          <div className="caution-tape-track">
            <span>{TAPE_TEXT}</span>
            <span>{TAPE_TEXT}</span>
          </div>
        </div>

        <div className="caution-tape-strip caution-tape-strip--bottom">
          <div className="caution-tape-hazards" />
          <div className="caution-tape-track">
            <span>{TAPE_TEXT}</span>
            <span>{TAPE_TEXT}</span>
          </div>
        </div>
      </div>

      {/* Blueprint / Matrix Mono Grid Overlay */}
      <div className="lab-grid-overlay" aria-hidden="true" />

      <div className="lab-container">
        <div className="lab-top-bar">
          <div>
            <span className="lab-kicker">// TOP SECRET // R&amp;D SANDBOX</span>
            <h2 id="lab-heading" className="lab-heading">
              Ideas in the dark.
            </h2>
            <p className="lab-subtitle">
              Unfinished prototypes, hardware bench tests, and late-night shader
              experiments before they graduate into full builds.
            </p>
          </div>

          <button
            type="button"
            className="blueprint-toggle-btn"
            data-cursor="VIEW"
            aria-pressed={blueprintMode}
            onClick={() => setBlueprintMode((prev) => !prev)}
          >
            <span className="toggle-indicator" aria-hidden="true" />
            {blueprintMode
              ? 'Blueprint / Matrix Mode: ON'
              : 'Blueprint / Matrix Mode'}
          </button>
        </div>

        {blueprintMode && (
          <div className="lab-blueprint-hud" role="status">
            GRID_PITCH: 24px / 96px // MONO_OVERLAY: ACTIVE // CLEARANCE: LAB-01
          </div>
        )}

        <div className="lab-cards-grid">
          {EXPERIMENTS.map((exp) => (
            <article
              key={exp.id}
              className="lab-mini-card"
              style={{ '--card-tilt': exp.tilt }}
            >
              <div>
                <div className="lab-card-header">
                  <span className="lab-card-code">{exp.code}</span>
                  <span className="lab-card-status">{exp.status}</span>
                </div>
                <h3 className="lab-card-title" style={{ marginTop: '0.85rem' }}>
                  {exp.title}
                </h3>
                <p className="lab-card-desc" style={{ marginTop: '0.5rem' }}>
                  {exp.description}
                </p>
              </div>
              <div className="lab-card-metric">{exp.metric}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LabSection;
