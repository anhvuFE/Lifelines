import type { Variants } from 'framer-motion';

/**
 * Animation duration constants (in seconds)
 * Slow, contemplative pace as per design requirements
 */
export const DURATION = {
  fast: 0.3,
  normal: 0.6,
  slow: 0.9,
  slower: 1.2,
} as const;

/**
 * Easing presets - using type assertion for framer-motion compatibility
 */
export const EASING = {
  gentle: [0.4, 0, 0.2, 1] as [number, number, number, number],
  easeOut: [0, 0, 0.2, 1] as [number, number, number, number],
  easeIn: [0.4, 0, 1, 1] as [number, number, number, number],
} as const;

/**
 * Fade in animation
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: DURATION.normal,
      ease: EASING.gentle,
    },
  },
};

/**
 * Fade in from below animation
 */
export const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.normal,
      ease: EASING.gentle,
    },
  },
};

/**
 * Fade in from above animation
 */
export const fadeInDown: Variants = {
  hidden: {
    opacity: 0,
    y: -24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.normal,
      ease: EASING.gentle,
    },
  },
};

/**
 * Fade in from left animation
 */
export const fadeInLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -24,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: DURATION.normal,
      ease: EASING.gentle,
    },
  },
};

/**
 * Fade in from right animation
 */
export const fadeInRight: Variants = {
  hidden: {
    opacity: 0,
    x: 24,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: DURATION.normal,
      ease: EASING.gentle,
    },
  },
};

/**
 * Slow scale animation for images
 */
export const slowScale: Variants = {
  hidden: {
    scale: 1,
  },
  visible: {
    scale: 1.05,
    transition: {
      duration: DURATION.slower,
      ease: EASING.gentle,
    },
  },
};

/**
 * Stagger children animation container
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

/**
 * Page transition variants
 */
export const pageTransition: Variants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.normal,
      ease: EASING.gentle,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: DURATION.fast,
      ease: EASING.easeIn,
    },
  },
};
