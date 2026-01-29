import type { FC } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setVolume, toggleMute } from '@/store/slices/audioSlice';
import { useAudioPlayer } from '@/features/audio';
import { Icon, Paragraph } from '@/components/atoms';
import { AudioControls } from './AudioControls';
import { AudioProgress } from './AudioProgress';
import { AudioWaveform } from './AudioWaveform';

interface AudioPlayerProps {
  showWaveform?: boolean;
  showVolume?: boolean;
  className?: string;
}

export const AudioPlayer: FC<AudioPlayerProps> = ({
  showWaveform = true,
  showVolume = true,
  className,
}) => {
  const dispatch = useAppDispatch();
  const { duration, volume, isMuted } = useAppSelector((state) => state.audio);
  const { isPlaying, currentTrack, currentTime, togglePlayPause, seek } = useAudioPlayer();

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setVolume(parseFloat(e.target.value)));
  };

  const handleToggleMute = () => {
    dispatch(toggleMute());
  };

  if (!currentTrack) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        'group rounded-2xl bg-beige-100 p-6',
        'shadow-lg border border-beige-200',
        className
      )}
    >
      {/* Track info */}
      <div className="flex items-center gap-4 mb-6">
        {showWaveform && <AudioWaveform isPlaying={isPlaying} />}
        <div className="flex-1 min-w-0">
          <Paragraph className="font-medium text-warm-gray-900 truncate">
            {currentTrack.title}
          </Paragraph>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6">
        <AudioControls isPlaying={isPlaying} onTogglePlay={togglePlayPause} />

        <div className="flex-1">
          <AudioProgress currentTime={currentTime} duration={duration} onSeek={seek} />
        </div>

        {/* Volume control */}
        {showVolume && (
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleMute}
              className={cn(
                'p-2 rounded-lg',
                'text-warm-gray-600 hover:text-warm-gray-900',
                'hover:bg-beige-200',
                'transition-colors duration-300',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-wood-brown'
              )}
              aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            >
              <Icon name={isMuted || volume === 0 ? 'volume-off' : 'volume-up'} size="md" />
            </button>

            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className={cn(
                'w-20 h-1 rounded-full appearance-none cursor-pointer',
                'bg-beige-300',
                '[&::-webkit-slider-thumb]:appearance-none',
                '[&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3',
                '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-wood-brown',
                '[&::-webkit-slider-thumb]:cursor-pointer',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-wood-brown'
              )}
              aria-label="Âm lượng"
            />
          </div>
        )}
      </div>

      {/* Transcript (if available) */}
      {currentTrack.transcript && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 pt-6 border-t border-beige-200"
        >
          <Paragraph size="sm" className="text-warm-gray-600 italic leading-relaxed">
            "{currentTrack.transcript}"
          </Paragraph>
        </motion.div>
      )}
    </motion.div>
  );
};
