import type { FC } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface AudioWaveformProps {
  isPlaying: boolean;
  className?: string;
}

// Pre-defined bar heights to avoid impure Math.random in render
const bars = [
  { id: 0, delay: 0, baseHeight: 35 },
  { id: 1, delay: 0.1, baseHeight: 28 },
  { id: 2, delay: 0.2, baseHeight: 42 },
  { id: 3, delay: 0.3, baseHeight: 32 },
  { id: 4, delay: 0.4, baseHeight: 38 },
];

/**
 * Simple animated waveform visualization
 */
export const AudioWaveform: FC<AudioWaveformProps> = ({ isPlaying, className }) => {
  return (
    <div
      className={cn('flex items-end gap-1 h-8', className)}
      role="img"
      aria-label={isPlaying ? 'Đang phát âm thanh' : 'Âm thanh đã tạm dừng'}
    >
      {bars.map((bar) => (
        <motion.div
          key={bar.id}
          className="w-1 bg-wood-brown rounded-full"
          initial={{ height: 8 }}
          animate={
            isPlaying
              ? {
                  height: [8, bar.baseHeight, 12, bar.baseHeight * 0.8, 8],
                  transition: {
                    duration: 1.2,
                    repeat: Infinity,
                    delay: bar.delay,
                    ease: 'easeInOut',
                  },
                }
              : { height: 8 }
          }
        />
      ))}
    </div>
  );
};
