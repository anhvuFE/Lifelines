import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCurrentTrack, pause } from '@/store/slices/audioSlice';
import { useAudioPlayer, formatTime } from '@/features/audio';
import { Icon, Paragraph } from '@/components/atoms';
import { AudioWaveform } from '@/components/molecules/AudioPlayer/AudioWaveform';
import type { AudioTrack } from '@/types';

interface AudioNarrationProps {
  track: AudioTrack;
  memoryId: string;
}

export const AudioNarration: React.FC<AudioNarrationProps> = ({ track, memoryId }) => {
  const dispatch = useAppDispatch();
  const { duration } = useAppSelector((state) => state.audio);
  const { isPlaying, currentTrack, currentTime, togglePlayPause, seek } = useAudioPlayer();

  // Load track when memory changes
  useEffect(() => {
    dispatch(setCurrentTrack(track));
    dispatch(pause());
  }, [memoryId, track, dispatch]);

  const isCurrentTrack = currentTrack?.id === track.id;
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    seek(percent * duration);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className={cn('w-full max-w-2xl mx-auto', 'bg-beige-100/5 backdrop-blur-md rounded-2xl p-6')}
    >
      {/* Controls */}
      <div className="flex items-center gap-4 mb-4">
        <motion.button
          onClick={togglePlayPause}
          className={cn(
            'w-12 h-12 rounded-full',
            'bg-wood-brown text-beige-50',
            'flex items-center justify-center',
            'hover:bg-wood-brown/90',
            'transition-colors duration-300'
          )}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={isPlaying && isCurrentTrack ? 'Tạm dừng' : 'Phát'}
        >
          <Icon name={isPlaying && isCurrentTrack ? 'pause' : 'play'} size="md" />
        </motion.button>

        <div className="flex-1">
          <p className="text-beige-100 font-medium text-sm mb-2">{track.title}</p>

          {/* Progress bar */}
          <div
            onClick={handleProgressClick}
            className={cn(
              'relative h-1.5 rounded-full cursor-pointer',
              'bg-beige-100/20'
            )}
            role="slider"
            aria-label="Tiến trình phát"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
          >
            <motion.div
              className="absolute left-0 top-0 h-full bg-wood-brown rounded-full"
              style={{ width: `${progress}%` }}
              initial={false}
            />
          </div>

          {/* Time */}
          <div className="flex justify-between mt-1">
            <span className="text-xs text-beige-300 tabular-nums">
              {formatTime(currentTime)}
            </span>
            <span className="text-xs text-beige-300 tabular-nums">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        <AudioWaveform isPlaying={isPlaying && isCurrentTrack} className="hidden sm:flex" />
      </div>

      {/* Transcript */}
      <AnimatePresence mode="wait">
        {track.transcript && (
          <motion.div
            key={memoryId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="pt-4 border-t border-beige-100/10"
          >
            <Paragraph size="sm" className="text-beige-200/80 italic leading-relaxed">
              "{track.transcript}"
            </Paragraph>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
