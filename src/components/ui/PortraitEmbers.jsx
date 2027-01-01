const EMBERS = [
  { left: '16%', bottom: '8%', size: 3, delay: '0s', duration: '5.2s', color: '#FF2A2A' },
  { left: '24%', bottom: '18%', size: 2, delay: '1.1s', duration: '4.6s', color: '#F2EFE9' },
  { left: '33%', bottom: '4%', size: 3.5, delay: '2.3s', duration: '5.8s', color: '#FF2A2A' },
  { left: '42%', bottom: '14%', size: 2.5, delay: '0.6s', duration: '4.9s', color: '#FF6A4A' },
  { left: '54%', bottom: '6%', size: 2, delay: '1.9s', duration: '5.4s', color: '#F2EFE9' },
  { left: '62%', bottom: '20%', size: 3, delay: '0.4s', duration: '4.4s', color: '#FF2A2A' },
  { left: '71%', bottom: '10%', size: 2.5, delay: '2.8s', duration: '5.6s', color: '#FF6A4A' },
  { left: '79%', bottom: '15%', size: 2, delay: '1.5s', duration: '4.8s', color: '#F2EFE9' },
  { left: '29%', bottom: '26%', size: 2, delay: '3.2s', duration: '5.1s', color: '#FF2A2A' },
  { left: '67%', bottom: '24%', size: 2.5, delay: '2.1s', duration: '4.7s', color: '#FF2A2A' },
];

/**
 * Subtle energy scanline sweep + floating crimson/white embers drifting upward in Z-depth.
 */
export default function PortraitEmbers({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Subtle Energy Scanline Overlay */}
      <div
        className="energy-scanlines absolute inset-x-4 bottom-0 top-6 opacity-25 mix-blend-screen"
        style={{
          backgroundImage:
            'repeating-linear-gradient(180deg, rgba(255, 42, 42, 0.22) 0px, rgba(255, 42, 42, 0.22) 1px, transparent 1px, transparent 5px)',
          maskImage: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0.9) 15%, transparent 72%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0.9) 15%, transparent 72%)',
        }}
      />

      {/* Floating Glowing Embers Drifting Upward */}
      {EMBERS.map((ember, idx) => (
        <span
          key={idx}
          className="ember-particle absolute rounded-full will-change-transform"
          style={{
            left: ember.left,
            bottom: ember.bottom,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            backgroundColor: ember.color,
            boxShadow: `0 0 ${ember.size * 4}px ${ember.color}`,
            animationDelay: ember.delay,
            animationDuration: ember.duration,
          }}
        />
      ))}
    </div>
  );
}
