import React, { useState, useEffect, useCallback } from 'react';

const PROJECTS = [
  {
    id: 'raksha-plus',
    number: '01',
    title: 'Raksha Plus',
    tagline: 'AI Automotive Safety & V2V Dense-Fog Alert System',
    badge: '2nd / ~50K Ideas • AIC IIT Delhi Lab Access',
    category: 'EMBEDDED AI / IOT',
    year: '2026',
    summary:
      'An end-to-end vehicle safety co-pilot combining real-time Driver Monitoring System (DMS) vision on Raspberry Pi 4B with low-latency ESP32 Vehicle-to-Vehicle (V2V) dense-fog alerts and automated GPS/Telegram emergency dispatch.',
    highlights: [
      'Real-time drowsiness, distraction, and eye-aspect-ratio (EAR) detection on Raspberry Pi 4B',
      'ESP32 V2V wireless beacon network for zero-visibility dense-fog collision warnings',
      'Automated GPS coordinate logging and instant Telegram SOS alerts on impact or critical fatigue',
      'Awarded 2nd place out of ~50,000 ideas with AIC IIT Delhi Lab Access for hardware prototyping',
    ],
    techStack: [
      'ESP32',
      'Raspberry Pi 4B',
      'OpenCV',
      'Python',
      'C++',
      'V2V RF/ESP-NOW',
      'GPS Neo-6M',
      'Telegram Bot API',
    ],
    githubUrl: 'https://github.com/sharmakshay480-dev',
    liveUrl: 'https://github.com/sharmakshay480-dev',
  },
  {
    id: 'smart-retail-trolley',
    number: '02',
    title: 'Smart Retail Trolley',
    tagline: 'AI Vision Checkout & Indoor Aisle Navigation',
    badge: 'RETAIL AUTOMATION • COMPUTER VISION',
    category: 'EDGE AI / RETAILTECH',
    year: '2026',
    summary:
      'A smart shopping cart built for high-footfall Indian supermarkets that eliminates billing queues using overhead AI camera product recognition, live cart totalization, and turn-by-turn indoor aisle navigation.',
    highlights: [
      'AI camera pipeline for instant multi-SKU item scanning as products enter the basket',
      'Automated real-time billing summary with UPI/QR instant checkout readiness',
      'Indoor aisle navigation & store-map routing to locate discounted or out-of-sight items',
      'Weight-sensor cross-verification to prevent missed scans and shrinkage',
    ],
    techStack: [
      'Python',
      'YOLOv8 / Edge Vision',
      'ESP32 / Embedded',
      'React',
      'WebSockets',
      'Load Cell HX711',
      'Indoor Mapping',
    ],
    githubUrl: 'https://github.com/sharmakshay480-dev',
    liveUrl: 'https://github.com/sharmakshay480-dev',
  },
  {
    id: 'farmvaani',
    number: '03',
    title: 'FarmVaani',
    tagline: 'Multilingual Voice-First Agri-Tech Platform',
    badge: 'AGRI-TECH • VOICE UI',
    category: 'WEB APP / ACCESSIBILITY',
    year: '2026',
    summary:
      'A multi-language React + Vite agri-tech web application designed for Indian farmers, featuring regional voice interaction, live mandi crop pricing, and actionable weather/advisory insights without literacy barriers.',
    highlights: [
      'Multilingual UI with regional voice-to-query and spoken responses via Web Speech API',
      'Real-time crop pricing & mandi rate comparison across nearby agricultural markets',
      'Lightweight, mobile-first React/Vite bundle optimized for low-bandwidth rural networks',
      'Clean high-contrast interface tailored for outdoor sunlight readability',
    ],
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Web Speech API',
      'i18n',
      'REST APIs',
      'PWA',
    ],
    githubUrl: 'https://github.com/sharmakshay480-dev',
    liveUrl: 'https://github.com/sharmakshay480-dev',
  },
  {
    id: 'esp32-autonomous-rover',
    number: '04',
    title: 'ESP32 Autonomous Rover',
    tagline: 'Dual-Mode RC & Sensor-Driven Obstacle Avoidance',
    badge: 'ROBOTICS • TELEMETRY',
    category: 'ROBOTICS / FIRMWARE',
    year: '2025',
    summary:
      'A rugged dual-mode robotic rover powered by an ESP32 microcontroller, seamlessly switching between manual FlySky RF remote piloting and autonomous IR obstacle-avoidance navigation with live sensor telemetry.',
    highlights: [
      'Precision dual H-bridge DC motor control via L298N driver with PWM speed ramping',
      '6-channel FlySky FS-i6 RC receiver integration using hardware interrupt pulse reading',
      'Multi-array IR obstacle avoidance with real-time evasive steering routines',
      'Modular sensor suite bay for ultrasonic, IMU, and environmental telemetry expansion',
    ],
    techStack: [
      'ESP32',
      'C++ / Arduino',
      'L298N Motor Driver',
      'FlySky Receiver',
      'IR Sensor Array',
      'PWM Control',
      'Sensor Suite',
    ],
    githubUrl: 'https://github.com/sharmakshay480-dev',
    liveUrl: 'https://github.com/sharmakshay480-dev',
  },
];

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const closeModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, closeModal]);

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="projects-section"
    >
      <style>{`
        .projects-section {
          position: relative;
          background-color: #070709;
          color: #f4f4f6;
          padding: 6.5rem 1.5rem;
          overflow: hidden;
          font-family: 'Space Grotesk', Inter, ui-sans-serif, system-ui, -apple-system, sans-serif;
        }

        .projects-container {
          max-width: 1240px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .projects-header {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 3.75rem;
        }

        .projects-kicker {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 0.8rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #FF2A2A;
          font-weight: 600;
        }

        .projects-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.25rem, 5vw, 4.25rem);
          font-weight: 800;
          line-height: 1.02;
          letter-spacing: -0.03em;
          color: #ffffff;
          margin: 0;
          max-width: 16ch;
        }

        .projects-subtext {
          color: #9ca3af;
          font-size: 1rem;
          max-width: 54ch;
          line-height: 1.6;
          margin: 0.25rem 0 0;
        }

        .doors-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 1.75rem;
        }

        @media (min-width: 640px) {
          .doors-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 1080px) {
          .doors-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .door-portal {
          position: relative;
          height: 410px;
          perspective: 1200px;
          cursor: pointer;
          background: transparent;
          border: none;
          padding: 0;
          text-align: left;
          outline: none;
        }

        .door-frame {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: #0d0d12;
          overflow: hidden;
          transition: border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s ease;
        }

        .door-portal:hover .door-frame,
        .door-portal:focus-visible .door-frame {
          border-color: rgba(255, 42, 42, 0.55);
          box-shadow: 0 20px 50px -15px rgba(255, 42, 42, 0.32),
                      0 0 28px rgba(255, 42, 42, 0.14);
          transform: translateY(-4px);
        }

        .door-inner-abyss {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 80% 50%, rgba(255, 42, 42, 0.28), rgba(15, 15, 20, 0.96) 65%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 1.5rem;
          z-index: 1;
        }

        .door-abyss-hint {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.72rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #ff6b6b;
          opacity: 0;
          transform: translateX(8px);
          transition: opacity 0.35s ease, transform 0.35s ease;
          align-self: flex-end;
        }

        .door-portal:hover .door-abyss-hint,
        .door-portal:focus-visible .door-abyss-hint {
          opacity: 1;
          transform: translateX(0);
        }

        .door-leaf {
          position: absolute;
          inset: 6px;
          border-radius: 10px;
          background: linear-gradient(155deg, #16161e 0%, #0d0d12 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transform-origin: left center;
          transform: rotateY(0deg);
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.4s ease,
                      box-shadow 0.4s ease;
          z-index: 2;
          backface-visibility: hidden;
        }

        .door-portal:hover .door-leaf,
        .door-portal:focus-visible .door-leaf {
          transform: rotateY(-24deg);
          border-color: rgba(255, 42, 42, 0.45);
          box-shadow: 12px 0 32px rgba(0, 0, 0, 0.75);
        }

        .door-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .door-num {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.85rem;
          font-weight: 700;
          color: #FF2A2A;
          letter-spacing: 0.12em;
        }

        .door-category {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          color: #9ca3af;
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 0.2rem 0.5rem;
          border-radius: 999px;
        }

        .door-center {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          margin: auto 0;
        }

        .door-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.55rem;
          font-weight: 700;
          line-height: 1.15;
          color: #ffffff;
          margin: 0;
        }

        .door-tagline {
          font-size: 0.875rem;
          line-height: 1.5;
          color: #a1a1aa;
          margin: 0;
        }

        .door-badge {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.68rem;
          line-height: 1.4;
          color: #fca5a5;
          background: rgba(255, 42, 42, 0.1);
          border: 1px solid rgba(255, 42, 42, 0.25);
          padding: 0.35rem 0.6rem;
          border-radius: 6px;
          margin-top: 0.25rem;
        }

        .door-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .door-cta {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.72rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #e4e4e7;
          transition: color 0.3s ease;
        }

        .door-portal:hover .door-cta {
          color: #FF2A2A;
        }

        .door-handle {
          width: 8px;
          height: 28px;
          border-radius: 999px;
          background: linear-gradient(180deg, #52525b, #27272a);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: background 0.3s ease, box-shadow 0.3s ease;
        }

        .door-portal:hover .door-handle {
          background: #FF2A2A;
          box-shadow: 0 0 12px rgba(255, 42, 42, 0.8);
        }

        /* Modal Styles */
        .case-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9500;
          background: rgba(5, 5, 8, 0.82);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.25rem;
          animation: modalFadeIn 0.22s ease-out forwards;
        }

        .case-modal-card {
          position: relative;
          width: 100%;
          max-width: 720px;
          max-height: 90vh;
          overflow-y: auto;
          background: #0e0e14;
          border: 1px solid rgba(255, 42, 42, 0.35);
          border-radius: 18px;
          padding: 2rem;
          box-shadow: 0 25px 70px rgba(0, 0, 0, 0.85),
                      0 0 40px rgba(255, 42, 42, 0.14);
          animation: modalSlideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          color: #f4f4f6;
        }

        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalSlideUp {
          from {
            opacity: 0;
            transform: translateY(18px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .modal-close-btn {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          width: 36px;
          height: 36px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #f4f4f6;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }

        .modal-close-btn:hover {
          background: rgba(255, 42, 42, 0.18);
          border-color: #FF2A2A;
          color: #ffffff;
        }

        .modal-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.9rem;
          padding-right: 2.5rem;
        }

        .modal-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.75rem, 3.5vw, 2.5rem);
          font-weight: 800;
          margin: 0 0 0.5rem;
          color: #ffffff;
          line-height: 1.1;
        }

        .modal-summary {
          color: #d4d4d8;
          font-size: 0.98rem;
          line-height: 1.65;
          margin: 1rem 0 1.5rem;
        }

        .modal-section-label {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.72rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #FF2A2A;
          margin: 0 0 0.75rem;
        }

        .modal-highlights {
          list-style: none;
          padding: 0;
          margin: 0 0 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .modal-highlights li {
          position: relative;
          padding-left: 1.25rem;
          font-size: 0.92rem;
          line-height: 1.55;
          color: #a1a1aa;
        }

        .modal-highlights li::before {
          content: '>';
          position: absolute;
          left: 0;
          color: #FF2A2A;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-weight: 700;
        }

        .modal-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }

        .modal-tech-pill {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.74rem;
          color: #e4e4e7;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 0.35rem 0.7rem;
          border-radius: 6px;
        }

        .modal-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
          padding-top: 1.25rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .modal-btn-primary,
        .modal-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.7rem 1.2rem;
          border-radius: 8px;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.8rem;
          font-weight: 600;
          text-decoration: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }

        .modal-btn-primary {
          background: #FF2A2A;
          color: #ffffff;
          border: 1px solid #FF2A2A;
        }

        .modal-btn-primary:hover {
          background: #e62020;
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(255, 42, 42, 0.35);
        }

        .modal-btn-secondary {
          background: rgba(255, 255, 255, 0.05);
          color: #f4f4f6;
          border: 1px solid rgba(255, 255, 255, 0.16);
        }

        .modal-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.12);
          transform: translateY(-1px);
        }
      `}</style>

      <div className="projects-container">
        <header className="projects-header">
          <span className="projects-kicker">// SELECTED WORK 2026</span>
          <h2 id="selected-work-heading" className="projects-heading">
            Magic happens behind the doors.
          </h2>
          <p className="projects-subtext">
            Four hardware-to-cloud builds spanning automotive AI safety, smart
            retail vision, multilingual agri-tech, and autonomous robotics.
          </p>
        </header>

        <div className="doors-grid">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              className="door-portal"
              data-cursor="OPEN"
              aria-label={`Open case study for ${project.title}`}
              onClick={() => setSelectedProject(project)}
            >
              <div className="door-frame">
                <div className="door-inner-abyss" aria-hidden="true">
                  <span className="door-abyss-hint">ENTER PORTAL →</span>
                </div>

                <div className="door-leaf">
                  <div className="door-top">
                    <span className="door-num">{project.number}</span>
                    <span className="door-category">{project.category}</span>
                  </div>

                  <div className="door-center">
                    <h3 className="door-title">{project.title}</h3>
                    <p className="door-tagline">{project.tagline}</p>
                    <div className="door-badge">{project.badge}</div>
                  </div>

                  <div className="door-bottom">
                    <span className="door-cta">Inspect Build</span>
                    <span className="door-handle" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="case-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={closeModal}
        >
          <div
            className="case-modal-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={closeModal}
              aria-label="Close case study modal"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="modal-meta">
              <span className="door-num">DOOR {selectedProject.number}</span>
              <span className="door-category">{selectedProject.category}</span>
              <span className="door-category">{selectedProject.year}</span>
            </div>

            <h3 id="case-modal-title" className="modal-title">
              {selectedProject.title}
            </h3>

            <div className="door-badge" style={{ display: 'inline-block' }}>
              {selectedProject.badge}
            </div>

            <p className="modal-summary">{selectedProject.summary}</p>

            <h4 className="modal-section-label">// Architecture &amp; Impact</h4>
            <ul className="modal-highlights">
              {selectedProject.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4 className="modal-section-label">// Tech Stack</h4>
            <div className="modal-tech-list">
              {selectedProject.techStack.map((tech) => (
                <span key={tech} className="modal-tech-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="modal-actions">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-btn-primary"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub Repo
              </a>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-btn-secondary"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                Live / Demo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
