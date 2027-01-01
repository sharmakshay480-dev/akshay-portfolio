export default function NoiseOverlay() {
  const noiseSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
      <filter id="filmNoise">
        <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="220" height="220" filter="url(#filmNoise)" opacity="1" />
    </svg>`
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9990] overflow-hidden"
    >
      {/* Animated SVG Film Grain */}
      <div
        className="animate-film-grain absolute -inset-[8%] h-[116%] w-[116%]"
        style={{
          opacity: 0.035,
          mixBlendMode: 'overlay',
          backgroundImage: `url("data:image/svg+xml,${noiseSvg}")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Soft Viewport Edge Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(5,5,7,0) 58%, rgba(5,5,7,0.55) 100%)',
        }}
      />
    </div>
  );
}
