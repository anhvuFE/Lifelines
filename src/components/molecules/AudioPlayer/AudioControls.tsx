import type { FC } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/atoms';

interface AudioControlsProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  disabled?: boolean;
}

export const AudioControls: FC<AudioControlsProps> = ({
  isPlaying,
  onTogglePlay,
  disabled = false,
}) => {
  return (
    <motion.button
      type="button"
      onClick={onTogglePlay}
      disabled={disabled}
      className={cn(
        'flex items-center justify-center',
        'w-14 h-14 rounded-full',
        'bg-wood-brown text-beige-50',
        'hover:bg-wood-brown/90',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-wood-brown focus-visible:ring-offset-2',
        'transition-colors duration-300',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
      whileHover={!disabled ? { scale: 1.05 } : undefined}
      whileTap={!disabled ? { scale: 0.95 } : undefined}
      aria-label={isPlaying ? 'Tạm dừng' : 'Phát'}
    >
      <Icon name={isPlaying ? 'pause' : 'play'} size="lg" />
    </motion.button>
  );
};
