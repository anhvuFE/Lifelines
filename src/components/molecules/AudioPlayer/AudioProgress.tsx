import { useCallback, useRef, type FC, type MouseEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { formatTime } from '@/features/audio/utils/formatTime';

interface AudioProgressProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}

export const AudioProgress: FC<AudioProgressProps> = ({ currentTime, duration, onSeek }) => {
  const progressRef = useRef<HTMLDivElement>(null);
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (!progressRef.current || !duration) return;

      const rect = progressRef.current.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      const newTime = percent * duration;
      onSeek(Math.max(0, Math.min(duration, newTime)));
    },
    [duration, onSeek]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (!duration) return;

      const step = e.shiftKey ? 10 : 5; // 10s with shift, 5s without

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          onSeek(Math.max(0, currentTime - step));
          break;
        case 'ArrowRight':
          e.preventDefault();
          onSeek(Math.min(duration, currentTime + step));
          break;
        case 'Home':
          e.preventDefault();
          onSeek(0);
          break;
        case 'End':
          e.preventDefault();
          onSeek(duration);
          break;
      }
    },
    [currentTime, duration, onSeek]
  );

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-sans text-warm-gray-600 tabular-nums w-12 text-right">
        {formatTime(currentTime)}
      </span>

      <div
        ref={progressRef}
        role="slider"
        tabIndex={0}
        aria-label="Tiến trình phát"
        aria-valuemin={0}
        aria-valuemax={Math.round(duration)}
        aria-valuenow={Math.round(currentTime)}
        aria-valuetext={`${formatTime(currentTime)} / ${formatTime(duration)}`}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={cn(
          'relative flex-1 h-2 rounded-full',
          'bg-beige-300 cursor-pointer',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-wood-brown focus-visible:ring-offset-2'
        )}
      >
        {/* Progress bar */}
        <motion.div
          className="absolute left-0 top-0 h-full bg-wood-brown rounded-full"
          style={{ width: `${progress}%` }}
          initial={false}
        />

        {/* Handle */}
        <motion.div
          className={cn(
            'absolute top-1/2 -translate-y-1/2 -translate-x-1/2',
            'w-4 h-4 rounded-full',
            'bg-wood-brown shadow-md',
            'opacity-0 group-hover:opacity-100',
            'transition-opacity duration-300'
          )}
          style={{ left: `${progress}%` }}
          initial={false}
        />
      </div>

      <span className="text-sm font-sans text-warm-gray-600 tabular-nums w-12">
        {formatTime(duration)}
      </span>
    </div>
  );
};
