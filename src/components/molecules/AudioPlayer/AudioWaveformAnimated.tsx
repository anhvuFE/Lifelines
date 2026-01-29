import { motion } from 'framer-motion';
import { useMemo } from 'react';
import { cn } from '@/utils/cn';

interface AudioWaveformAnimatedProps {
  isPlaying: boolean;
  progress: number;
  barCount?: number;
  className?: string;
}

export const AudioWaveformAnimated: React.FC<AudioWaveformAnimatedProps> = ({
  isPlaying,
  progress,
  barCount = 40,
  className,
}) => {
  // Generate consistent bar heights
  const barHeights = useMemo(() => {
    const heights: number[] = [];
    for (let i = 0; i < barCount; i++) {
      // Create a wave pattern
      const wave = Math.sin((i / barCount) * Math.PI * 3) * 0.3;
      const random = ((i * 7 + 13) % 17) / 17; // Pseudo-random
      heights.push(0.2 + random * 0.6 + wave);
    }
    return heights;
  }, [barCount]);

  const activeBarIndex = Math.floor(progress * barCount);

  return (
    <div className={cn('flex items-center justify-center gap-[2px] h-16', className)}>
      {barHeights.map((height, index) => {
        const isActive = index <= activeBarIndex;
        const isPast = index < activeBarIndex;

        return (
          <motion.div
            key={index}
            className={cn(
              'w-1 rounded-full',
              isPast ? 'bg-rust' : isActive ? 'bg-rust' : 'bg-sepia/30'
            )}
            initial={{ height: 8 }}
            animate={{
              height: isPlaying
                ? [
                    height * 64,
                    height * 64 * 0.5,
                    height * 64 * 0.8,
                    height * 64,
                  ]
                : height * 64 * 0.3,
              opacity: isActive ? 1 : 0.5,
            }}
            transition={
              isPlaying
                ? {
                    duration: 0.4 + (index % 3) * 0.1,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                    delay: (index % 5) * 0.05,
                  }
                : { duration: 0.3 }
            }
          />
        );
      })}
    </div>
  );
};

// Circular audio visualizer
export const CircularWaveform: React.FC<{
  isPlaying: boolean;
  className?: string;
}> = ({ isPlaying, className }) => {
  const bars = 24;

  return (
    <div className={cn('relative w-32 h-32', className)}>
      {Array.from({ length: bars }).map((_, i) => {
        const angle = (i / bars) * 360;
        const height = 15 + ((i * 7 + 5) % 13);

        return (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 w-1 bg-rust rounded-full origin-bottom"
            style={{
              transform: `rotate(${angle}deg) translateY(-20px)`,
              marginLeft: -2,
            }}
            animate={{
              height: isPlaying
                ? [height, height * 1.5, height * 0.7, height]
                : height * 0.5,
            }}
            transition={
              isPlaying
                ? {
                    duration: 0.5 + (i % 4) * 0.1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: (i % 6) * 0.05,
                  }
                : { duration: 0.3 }
            }
          />
        );
      })}

      {/* Center circle */}
      <motion.div
        className="absolute inset-6 rounded-full bg-sepia/20"
        animate={{
          scale: isPlaying ? [1, 1.05, 1] : 1,
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};
