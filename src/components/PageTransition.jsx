import { motion } from 'framer-motion';

const variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15, ease: 'easeIn' } },
};

/**
 * Wraps every page so route changes fade/slide via Framer Motion.
 * `contained={false}` lets a page lay out its own full-width sections (the home page).
 */
export default function PageTransition({ children, className = '', contained = true }) {
  return (
    <motion.main
      id="main"
      className={`page${contained ? ' container' : ' page--bleed'} ${className}`}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.main>
  );
}
