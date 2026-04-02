import { motion } from 'framer-motion';

const pageVariants = {
  enter: (direction) => ({
    opacity: 0,
    y: direction > 0 ? 40 : -40,
    scale: 0.96,
    filter: 'blur(6px)',
  }),
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: (direction) => ({
    opacity: 0,
    y: direction > 0 ? -30 : 30,
    scale: 0.96,
    filter: 'blur(4px)',
  }),
};

const pageTransition = {
  type: 'tween',
  ease: [0.22, 1, 0.36, 1],
  duration: 0.55,
};

export default function ScreenWrapper({ children, direction }) {
  return (
    <motion.div
      custom={direction}
      variants={pageVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
}
