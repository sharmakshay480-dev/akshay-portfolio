import { Children, forwardRef, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AppearTitle = forwardRef(function AppearTitle(
  { children, className = '', isFooter = false, delay = 0, once = true },
  forwardedRef
) {
  const localRef = useRef(null);
  const isInView = useInView(localRef, { once, margin: '-8% 0px' });

  const setRefs = (node) => {
    localRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  const items = Children.toArray(children);
  const staggerStep = isFooter ? 0.1 : 0.055;

  return (
    <div ref={setRefs} className={`overflow-hidden ${className}`}>
      {items.map((child, index) => (
        <div key={index} className="overflow-hidden">
          <motion.div
            initial={{ y: '100%', skewY: 1, opacity: isFooter ? 0 : 1 }}
            animate={
              isInView
                ? { y: '0%', skewY: 0, opacity: 1 }
                : { y: '100%', skewY: 1, opacity: isFooter ? 0 : 1 }
            }
            transition={{
              duration: 0.55,
              delay: delay + index * staggerStep,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {child}
          </motion.div>
        </div>
      ))}
    </div>
  );
});

export default AppearTitle;
