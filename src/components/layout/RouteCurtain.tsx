import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * A deep-green curtain that sweeps up across the screen when the route changes,
 * covering the swap between pages. Skipped on first load (the preloader handles that).
 */
export const RouteCurtain: React.FC = () => {
  const { pathname } = useLocation();
  const prefersReduced = usePrefersReducedMotion();
  const firstPath = useRef(pathname);
  const hasNavigated = useRef(false);

  if (pathname !== firstPath.current) hasNavigated.current = true;
  if (!hasNavigated.current || prefersReduced) return null;

  return (
    <motion.div
      key={pathname}
      aria-hidden
      initial={{ y: '100%' }}
      animate={{ y: ['100%', '0%', '0%', '-100%'] }}
      transition={{ duration: 1.15, times: [0, 0.38, 0.52, 1], ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[9500] pointer-events-none bg-[#1C443B] flex items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: [0, 1, 1, 0], scaleX: [0, 1, 1, 1] }}
        transition={{ duration: 1.15, times: [0, 0.4, 0.5, 0.62], ease: 'easeOut' }}
        className="w-16 h-px bg-[#d7c2a3]/80 origin-center"
      />
    </motion.div>
  );
};
