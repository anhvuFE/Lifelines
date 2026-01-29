import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface FilmGrainProps {
  intensity?: 'light' | 'medium' | 'heavy';
  flicker?: boolean;
  className?: string;
}

export const FilmGrain: React.FC<FilmGrainProps> = ({
  intensity = 'light',
  flicker = true,
  className,
}) => {
  const opacityMap = {
    light: 0.03,
    medium: 0.06,
    heavy: 0.1,
  };

  return (
    <>
      {/* Static grain */}
      <div
        className={cn(
          'pointer-events-none fixed inset-0 z-[9999]',
          className
        )}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          opacity: opacityMap[intensity],
        }}
      />

      {/* Flicker effect */}
      {flicker && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[9998] bg-black"
          animate={{
            opacity: [0, 0.02, 0, 0.01, 0, 0.03, 0],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            repeatDelay: 3,
            times: [0, 0.1, 0.2, 0.3, 0.5, 0.7, 1],
          }}
        />
      )}

      {/* Vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-[9997]"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(0,0,0,0.15) 100%)',
        }}
      />

      {/* Scan lines */}
      <div
        className="pointer-events-none fixed inset-0 z-[9996]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px)',
        }}
      />
    </>
  );
};

// Light leak effect
export const LightLeak: React.FC<{ position?: 'left' | 'right' | 'top' }> = ({
  position = 'right',
}) => {
  const positionStyles = {
    left: 'left-0 top-1/4 w-1/3 h-1/2 bg-gradient-to-r from-orange-200/20 to-transparent',
    right: 'right-0 top-1/3 w-1/4 h-1/2 bg-gradient-to-l from-amber-100/15 to-transparent',
    top: 'top-0 left-1/4 w-1/2 h-1/4 bg-gradient-to-b from-yellow-100/10 to-transparent',
  };

  return (
    <motion.div
      className={cn('pointer-events-none fixed z-[9995]', positionStyles[position])}
      animate={{
        opacity: [0.3, 0.6, 0.3],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ filter: 'blur(60px)' }}
    />
  );
};
