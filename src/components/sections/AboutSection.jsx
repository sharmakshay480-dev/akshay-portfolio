import React from 'react';

const AI_HARDWARE_SKILLS = [
  'Python',
  'ESP32',
  'Raspberry Pi 4B',
  'OpenCV',
  'YOLOv8',
];

const WEB_MOTION_SKILLS = ['React', 'Vite', 'Tailwind', 'GSAP'];

const TIMELINE_ITEMS = [
  {
    year: '2026',
    title: 'Haryana Ideathon — 2nd Place',
    detail: '2nd / ~50K ideas • ₹50K prize for Raksha Plus automotive AI safety',
    accent: '#FF2A2A',
  },
  {
    year: '2026',
    title: 'AIC IIT Delhi Sonipat',
    detail: 'Granted hardware prototyping & incubation lab access',
    accent: '#FFE600',
  },
  {
    year: '2025',
    title: 'Bennett & GVM Hackathon Wins',
    detail: 'Podium finishes building rapid AI, IoT & full-stack prototypes',
    accent: '#00ffaa',
  },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="about-section"
    >
      <style>{`
        .about-section {
          position: relative;
          background-color: #070709;
          color: #f4f4f6;
          padding: 6.5rem 1.5rem;
          overflow: hidden;
          font-family: 'Space Grotesk', Inter, ui-sans-serif, system-ui, -apple-system, sans-serif;
        }

        .about-container {
          max-width: 1240px;
          margin: 0 auto;
        }

        .about-header {
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
          margin-bottom: 3.25rem;
        }

        .about-kicker {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 0.8rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #FF2A2A;
          font-weight: 600;
        }

        .about-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.15rem, 4.8vw, 3.85rem);
          font-weight: 800;
          line-height: 1.04;
          letter-spacing: -0.03em;
          color: #ffffff;
          margin: 0;
        }

        .bento-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 1.5rem;
        }

        @media (min-width: 900px) {
          .bento-grid {
            grid-template-columns: repeat(12, minmax(0, 1fr));
          }
        }

        .bento-card {
          background-color: #111115;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 2rem;
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        }

        .bento-card:hover {
          border-color: rgba(255, 255, 255, 0.18);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
        }

        @media (min-width: 900px) {
          .bento-bio {
            grid-column: span 7;
          }
          .bento-skills {
            grid-column: span 5;
          }
          .bento-timeline {
            grid-column: span 12;
          }
        }

        .bento-label {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.72rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #9ca3af;
          margin: 0 0 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .bento-label-dot {
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: #FF2A2A;
          display: inline-block;
        }

        .bio-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.5rem, 2.6vw, 2.1rem);
          font-weight: 700;
          line-height: 1.2;
          color: #ffffff;
          margin: 0 0 1rem;
        }

        .bio-copy {
          color: #a1a1aa;
          font-size: 0.98rem;
          line-height: 1.7;
          margin: 0 0 1.5rem;
          max-width: 60ch;
        }

        .bio-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
        }

        .bio-badge {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.75rem;
          color: #f4f4f6;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 0.45rem 0.85rem;
          border-radius: 999px;
        }

        .bio-badge--highlight {
          color: #fca5a5;
          background: rgba(255, 42, 42, 0.1);
          border-color: rgba(255, 42, 42, 0.3);
        }

        /* Floating Skills Pills */
        .skills-group {
          margin-bottom: 1.4rem;
        }

        .skills-group:last-child {
          margin-bottom: 0;
        }

        .skills-group-title {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.68rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #71717a;
          margin: 0 0 0.75rem;
        }

        .skills-pills-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
        }

        .skill-pill {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.8rem;
          font-weight: 500;
          color: #e4e4e7;
          background: #18181f;
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 0.5rem 0.9rem;
          border-radius: 999px;
          animation: pillFloat 4.5s ease-in-out infinite;
          transition: border-color 0.25s ease, color 0.25s ease, background 0.25s ease, transform 0.25s ease;
        }

        .skill-pill:hover {
          border-color: #FF2A2A;
          color: #ffffff;
          background: rgba(255, 42, 42, 0.14);
          transform: translateY(-3px) scale(1.03);
        }

        @keyframes pillFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        /* Vertical Timeline */
        .timeline-list {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          padding-left: 1.75rem;
          margin: 0.5rem 0 0;
        }

        .timeline-list::before {
          content: '';
          position: absolute;
          left: 5px;
          top: 6px;
          bottom: 6px;
          width: 2px;
          background: linear-gradient(180deg, #FF2A2A 0%, #FFE600 50%, rgba(255, 255, 255, 0.12) 100%);
        }

        .timeline-item {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .timeline-node {
          position: absolute;
          left: -1.75rem;
          top: 0.35rem;
          width: 12px;
          height: 12px;
          border-radius: 999px;
          border: 2px solid #111115;
        }

        .timeline-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.75rem;
        }

        .timeline-year {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.74rem;
          font-weight: 700;
          color: #a1a1aa;
          background: rgba(255, 255, 255, 0.06);
          padding: 0.15rem 0.55rem;
          border-radius: 4px;
        }

        .timeline-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.15rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0;
        }

        .timeline-detail {
          font-size: 0.92rem;
          color: #a1a1aa;
          line-height: 1.55;
          margin: 0;
        }
      `}</style>

      <div className="about-container">
        <header className="about-header">
          <span className="about-kicker">// 01. ABOUT &amp; CREDENTIALS</span>
          <h2 id="about-heading" className="about-heading">
            Engineering from silicon to pixels.
          </h2>
        </header>

        <div className="bento-grid">
          {/* Bio Card */}
          <div className="bento-card bento-bio">
            <p className="bento-label">
              <span className="bento-label-dot" aria-hidden="true" />
              PROFILE // BIO
            </p>
            <h3 className="bio-title">
              Akshay Sharma — Bridging Embedded AI, Robotics &amp; Interactive Web.
            </h3>
            <p className="bio-copy">
              Currently pursuing B.Tech in Computer Science &amp; Engineering
              (AI &amp; Data Science) at PIET and serving as an IoT Lab
              Ambassador. I love building end-to-end systems that start on
              microcontrollers and edge cameras and finish in crisp,
              high-craft web interfaces.
            </p>
            <div className="bio-badges">
              <span className="bio-badge bio-badge--highlight">
                B.Tech CSE (AI/DS) @ PIET
              </span>
              <span className="bio-badge">IoT Lab Ambassador</span>
              <span className="bio-badge">Hardware + Full-Stack</span>
            </div>
          </div>

          {/* Floating Skills Card */}
          <div className="bento-card bento-skills">
            <p className="bento-label">
              <span className="bento-label-dot" aria-hidden="true" />
              ARSENAL // FLOATING STACK
            </p>

            <div className="skills-group">
              <p className="skills-group-title">AI / Vision &amp; Embedded</p>
              <div className="skills-pills-wrap">
                {AI_HARDWARE_SKILLS.map((skill, idx) => (
                  <span
                    key={skill}
                    className="skill-pill"
                    style={{ animationDelay: `${idx * 0.35}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="skills-group">
              <p className="skills-group-title">Frontend &amp; Motion</p>
              <div className="skills-pills-wrap">
                {WEB_MOTION_SKILLS.map((skill, idx) => (
                  <span
                    key={skill}
                    className="skill-pill"
                    style={{ animationDelay: `${(idx + 2) * 0.4}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Vertical Timeline Card */}
          <div className="bento-card bento-timeline">
            <p className="bento-label">
              <span className="bento-label-dot" aria-hidden="true" />
              MILESTONES // VERTICAL TIMELINE
            </p>

            <div className="timeline-list">
              {TIMELINE_ITEMS.map((item) => (
                <div key={item.title} className="timeline-item">
                  <span
                    className="timeline-node"
                    aria-hidden="true"
                    style={{
                      backgroundColor: item.accent,
                      boxShadow: `0 0 12px ${item.accent}`,
                    }}
                  />
                  <div className="timeline-top">
                    <span className="timeline-year">{item.year}</span>
                    <h3 className="timeline-title">{item.title}</h3>
                  </div>
                  <p className="timeline-detail">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
