export default function NoiseOverlay() {
  const noiseSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
      <filter id="n">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="180" height="180" filter="url(#n)" opacity="1" />
    </svg>`
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9990] h-full w-full"
      style={{
        opacity: 0.035,
        backgroundImage: `url("data:image/svg+xml,${noiseSvg}")`,
        backgroundRepeat: 'repeat',
      }}
    />
  );
}
