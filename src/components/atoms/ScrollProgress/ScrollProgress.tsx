import { motion, useScroll, useSpring } from 'framer-motion';
import { cn } from '@/utils/cn';

interface ScrollProgressProps {
  className?: string;
  color?: string;
}

export const ScrollProgress: React.FC<ScrollProgressProps> = ({
  className,
}) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={cn(
        'fixed top-0 left-0 right-0 h-[2px] bg-rust origin-left z-[9999]',
        className
      )}
      style={{ scaleX }}
    />
  );
};
