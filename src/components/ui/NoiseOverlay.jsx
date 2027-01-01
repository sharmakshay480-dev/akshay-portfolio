import { useEffect, useState } from 'react';

/**
 * Lightweight static 128x128 canvas grain overlay (zero animation, zero SVG turbulence, zero mix-blend-mode).
 */
export default function NoiseOverlay() {
  const [grainUrl, setGrainUrl] = useState('');

  useEffect(() => {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const v = Math.floor(Math.random() * 255);
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    setGrainUrl(canvas.toDataURL('image/png'));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9990] overflow-hidden"
    >
      {grainUrl && (
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.025,
            backgroundImage: `url(${grainUrl})`,
            backgroundRepeat: 'repeat',
          }}
        />
      )}

      {/* Soft Static Edge Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(5,5,7,0) 58%, rgba(5,5,7,0.52) 100%)',
        }}
      />
    </div>
  );
}
