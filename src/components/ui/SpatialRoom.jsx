export default function SpatialRoom() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Lightweight Static Deep-Space Nebula */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 65% 50% at 24% 30%, rgba(13, 14, 31, 0.72) 0%, transparent 70%),
            radial-gradient(ellipse 52% 45% at 76% 42%, rgba(58, 8, 8, 0.45) 0%, transparent 68%),
            radial-gradient(ellipse 70% 55% at 50% 80%, rgba(13, 14, 31, 0.55) 0%, #050507 82%)
          `,
        }}
      />

      {/* Overhead Volumetric Spotlight Cone */}
      <div
        className="absolute -top-[14%] left-1/2 h-[75vh] w-[85vw] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse 52% 60% at 50% 18%, rgba(255,42,42,0.14) 0%, rgba(217,164,65,0.05) 38%, rgba(5,5,7,0) 75%)',
        }}
      />

      {/* Subtle Perspective Grid Floor */}
      <div
        className="absolute -left-[20%] bottom-[-8%] h-[65vh] w-[140%] origin-bottom opacity-25"
        style={{
          transform: 'perspective(900px) rotateX(72deg)',
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 42, 42, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '84px 84px',
          maskImage: 'radial-gradient(ellipse at 50% 35%, black 12%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 35%, black 12%, transparent 72%)',
        }}
      />
    </div>
  );
}
