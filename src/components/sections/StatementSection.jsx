import { motion } from 'framer-motion';

export default function StatementSection() {
  return (
    <section
      aria-label="Creative statement"
      className="relative flex min-h-[72vh] w-full flex-col items-center justify-center overflow-hidden bg-[#050507] px-6 py-24 text-center sm:py-32"
    >
      {/* Subtle overhead ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[340px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2A2A]/[0.09] blur-[130px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-12%' }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.26em] text-[#8E8E93] sm:text-sm">
          Every build starts as a bad idea.
        </p>

        {/* Primary Display Statement */}
        <div className="flex flex-wrap items-baseline justify-center gap-x-4 sm:gap-x-7">
          <span
            className="font-display text-[18vw] font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-[#FF2A2A] sm:text-[14vw] md:text-[9.5rem]"
            style={{
              textShadow: '0 0 60px rgba(255, 42, 42, 0.45)',
            }}
          >
            BAD
          </span>
          <span
            className="font-sans text-[15vw] font-semibold italic leading-[0.86] tracking-[-0.03em] text-[#F4F4F5] sm:text-[11.5vw] md:text-[8.25rem]"
            style={{
              textShadow: '0 0 42px rgba(244, 244, 245, 0.25)',
            }}
          >
            ideas
          </span>
        </div>

        {/* Wet Theatre Floor Specular Horizon + CSS-Mirrored Reflection */}
        <div className="relative mt-2 w-full max-w-4xl select-none" aria-hidden="true">
          {/* Horizon sheen */}
          <div className="mx-auto h-[1px] w-4/5 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div
            className="pointer-events-none mx-auto h-20 w-full blur-[5px]"
            style={{
              transform: 'scaleY(-1)',
              opacity: 0.32,
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 78%)',
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 78%)',
            }}
          >
            <div className="flex flex-wrap items-baseline justify-center gap-x-4 sm:gap-x-7">
              <span className="font-display text-[18vw] font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-[#FF2A2A] sm:text-[14vw] md:text-[9.5rem]">
                BAD
              </span>
              <span className="font-sans text-[15vw] font-semibold italic leading-[0.86] tracking-[-0.03em] text-[#F4F4F5] sm:text-[11.5vw] md:text-[8.25rem]">
                ideas
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
