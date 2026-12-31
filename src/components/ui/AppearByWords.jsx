import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function AppearByWords({
  children,
  className = '',
  delay = 0,
  stagger = 0.045,
  once = true,
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once, margin: '-10% 0px' });

  const words = typeof children === 'string' ? children.split(' ') : null;

  if (!words) {
    return (
      <motion.span
        ref={containerRef}
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${className}`}
      >
        {children}
      </motion.span>
    );
  }

  return (
    <span ref={containerRef} className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}>
      {words.map((word, index) => (
        <span key={`${index}-${word}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: '35%' }}
            animate={isInView ? { opacity: 1, y: '0%' } : { opacity: 0, y: '35%' }}
            transition={{
              duration: 0.45,
              delay: delay + index * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
