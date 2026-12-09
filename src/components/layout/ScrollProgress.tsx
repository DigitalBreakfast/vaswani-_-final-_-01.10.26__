import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

/** Hairline gold progress line at the top of the viewport. */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[#B89B6A] z-[9400] pointer-events-none"
    />
  );
};
