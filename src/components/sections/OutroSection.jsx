import React, { useState } from 'react';
import { useLenis } from '../layout/SmoothScroll';
import { portfolioData } from '../../data/portfolioData';

const MagneticLink = ({ href, label, external = false, children }) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.28;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.28;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      data-cursor="OPEN"
      className="magnetic-cta"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
    >
      {children}
      <span>{label}</span>
    </a>
  );
};

const OutroSection = () => {
  const [imgFailed, setImgFailed] = useState(false);
  const lenis = useLenis();

  const emailUrl =
    portfolioData.socials.find((s) => s.id === 'email')?.url ||
    'mailto:sharmakshay480@gmail.com';
  const githubUrl =
    portfolioData.socials.find((s) => s.id === 'github')?.url ||
    'https://github.com/sharmakshay480-dev';
  const linkedinUrl =
    portfolioData.socials.find((s) => s.id === 'linkedin')?.url ||
    'https://www.linkedin.com/in/akshay-sharma-7366843a5?utm_source=share_via&utm_content=profile&utm_medium=member_android';

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="outro-heading"
      className="outro-section"
    >
      <style>{`
        .outro-section {
          position: relative;
          background-color: #050507;
          color: #f4f4f6;
          padding: 7.5rem 1.5rem 4rem;
          overflow: hidden;
          font-family: 'Space Grotesk', Inter, ui-sans-serif, system-ui, -apple-system, sans-serif;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        /* Dramatic Spotlight */
        .outro-spotlight {
          position: absolute;
          top: -180px;
          left: 50%;
          transform: translateX(-50%);
          width: min(920px, 120vw);
          height: 540px;
          background: radial-gradient(
            ellipse at center,
            rgba(255, 255, 255, 0.12) 0%,
            rgba(255, 42, 42, 0.12) 32%,
            rgba(5, 5, 7, 0) 70%
          );
          pointer-events: none;
          z-index: 1;
        }

        .outro-container {
          position: relative;
          z-index: 3;
          max-width: 1160px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .outro-kicker {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.78rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #FF2A2A;
          margin-bottom: 1rem;
        }

        .outro-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.1rem, 5vw, 4rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: #ffffff;
          margin: 0 0 2.5rem;
        }

        /* Giant THANK YOU stage + /me-outro.png layer */
        .outro-stage {
          position: relative;
          width: 100%;
          min-height: 250px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0.5rem 0 3rem;
        }

        .outro-giant-text {
          font-family: 'Syne', sans-serif;
          font-size: clamp(3.6rem, 13.5vw, 11.5rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          line-height: 0.9;
          text-transform: uppercase;
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.14);
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.02) 100%);
          -webkit-background-clip: text;
          background-clip: text;
          user-select: none;
          pointer-events: none;
          margin: 0;
        }

        .outro-portrait-layer {
          position: relative;
          z-index: 2;
          margin-top: -2rem;
        }

        @media (min-width: 768px) {
          .outro-portrait-layer {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            margin-top: 0;
          }
        }

        .outro-portrait-img {
          width: 180px;
          height: 180px;
          object-fit: cover;
          border-radius: 999px;
          border: 2px solid rgba(255, 255, 255, 0.22);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8),
                      0 0 40px rgba(255, 42, 42, 0.22);
          background: #111115;
        }

        .outro-portrait-fallback {
          width: 168px;
          height: 168px;
          border-radius: 999px;
          background: radial-gradient(circle at 30% 30%, #1d1d26, #0d0d12);
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 0 20px 55px rgba(0, 0, 0, 0.85),
                      0 0 36px rgba(255, 42, 42, 0.2);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.25rem;
        }

        .outro-fallback-initials {
          font-family: 'Syne', sans-serif;
          font-size: 2.5rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.04em;
        }

        .outro-fallback-sub {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.65rem;
          letter-spacing: 0.16em;
          color: #FF2A2A;
        }

        /* Magnetic CTAs */
        .outro-cta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3.5rem;
        }

        .magnetic-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.85rem 1.45rem;
          border-radius: 999px;
          background: #111115;
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #f4f4f6;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.82rem;
          font-weight: 600;
          text-decoration: none;
          transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.25s ease,
                      background 0.25s ease,
                      box-shadow 0.25s ease;
          will-change: transform;
        }

        .magnetic-cta:hover {
          border-color: #FF2A2A;
          background: rgba(255, 42, 42, 0.12);
          color: #ffffff;
          box-shadow: 0 10px 28px rgba(255, 42, 42, 0.22);
        }

        .outro-bottom-bar {
          width: 100%;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .outro-copyright {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.75rem;
          color: #71717a;
        }

        .back-to-top-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.1rem;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #e4e4e7;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 0.75rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }

        .back-to-top-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(255, 255, 255, 0.35);
          transform: translateY(-2px);
        }
      `}</style>

      <div className="outro-spotlight" aria-hidden="true" />

      <div className="outro-container">
        <span className="outro-kicker">// FINALE // CURTAIN CALL</span>
        <h2 id="outro-heading" className="outro-heading">
          That&apos;s a wrap. Lights, please.
        </h2>

        <div className="outro-stage">
          <p className="outro-giant-text" aria-hidden="true">
            THANK YOU
          </p>

          <div className="outro-portrait-layer">
            {!imgFailed ? (
              <img
                src="/me-outro.png"
                alt="Akshay Sharma"
                className="outro-portrait-img"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="outro-portrait-fallback" aria-label="Akshay Sharma">
                <span className="outro-fallback-initials">AS</span>
                <span className="outro-fallback-sub">AKSHAY SHARMA</span>
              </div>
            )}
          </div>
        </div>

        <div className="outro-cta-row">
          <MagneticLink href={emailUrl} label="Email">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </MagneticLink>

          <MagneticLink
            href={githubUrl}
            label="GitHub"
            external
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </MagneticLink>

          <MagneticLink
            href={linkedinUrl}
            label="LinkedIn"
            external
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </MagneticLink>
        </div>

        <div className="outro-bottom-bar">
          <span className="outro-copyright">
            © {new Date().getFullYear()} Akshay Sharma // Built with React &amp; curiosity.
          </span>

          <button
            type="button"
            data-cursor="TOP"
            className="back-to-top-btn"
            onClick={scrollToTop}
          >
            Back to the top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default OutroSection;
