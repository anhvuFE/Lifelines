import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
}

// Album page flip transition
export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={{
          initial: {
            opacity: 0,
            y: 20,
            filter: 'blur(10px)',
          },
          animate: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            },
          },
          exit: {
            opacity: 0,
            y: -20,
            filter: 'blur(10px)',
            transition: {
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            },
          },
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

// Fade with scale transition
export const FadeScaleTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{
          opacity: 1,
          scale: 1,
          transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }
        }}
        exit={{
          opacity: 0,
          scale: 1.02,
          transition: {
            duration: 0.3,
          }
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

// Photo album flip effect
export const AlbumFlipTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        className="transform-gpu"
        style={{ transformStyle: 'preserve-3d', perspective: 1200 }}
        initial={{
          rotateY: 90,
          opacity: 0,
          transformOrigin: 'left center',
        }}
        animate={{
          rotateY: 0,
          opacity: 1,
          transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
        exit={{
          rotateY: -90,
          opacity: 0,
          transformOrigin: 'right center',
          transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

// Overlay transition for dramatic effect
export const OverlayTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname}>
          <motion.div
            className="fixed inset-0 bg-ink z-50"
            initial={{ scaleY: 1 }}
            animate={{
              scaleY: 0,
              transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }
            }}
            exit={{
              scaleY: 1,
              transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
            }}
            style={{ transformOrigin: 'top' }}
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.4, delay: 0.3 }
            }}
            exit={{ opacity: 0 }}
          >
            {children}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </>
  );
};
