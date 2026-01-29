import { useEffect, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { useAppDispatch } from '@/store/hooks';
import { setCurrentTrack, play, pause } from '@/store/slices/audioSlice';
import { ARCanvas, ARSession, ImageMarker } from '@/features/ar';
import { useImageTracking } from '@/features/ar/hooks/useImageTracking';
import { useAudioPlayer } from '@/features/audio';
import { Paragraph, Icon } from '@/components/atoms';
import { AudioWaveform } from '@/components/molecules/AudioPlayer/AudioWaveform';
import { sampleMemories } from '@/data/memories';

interface ARViewerProps {
  onClose?: () => void;
}

export const ARViewer: React.FC<ARViewerProps> = ({ onClose }) => {
  const dispatch = useAppDispatch();
  const { isPlaying, togglePlayPause } = useAudioPlayer();
  const { trackedImages, isScanning, startScanning, stopScanning, onImageDetected } =
    useImageTracking();
  const [detectedMemory, setDetectedMemory] = useState<(typeof sampleMemories)[0] | null>(null);

  // Handle image detection
  const handleImageDetected = useCallback(
    (imageId: string) => {
      const memory = sampleMemories.find((m) => m.id === imageId);
      if (memory) {
        setDetectedMemory(memory);
        dispatch(setCurrentTrack(memory.audio));
        dispatch(play());
      }
    },
    [dispatch]
  );

  // Start scanning when session is active
  const handleSessionStart = useCallback(() => {
    startScanning();
    onImageDetected(handleImageDetected);
  }, [startScanning, onImageDetected, handleImageDetected]);

  // Stop audio when session ends
  const handleSessionEnd = useCallback(() => {
    stopScanning();
    dispatch(pause());
    setDetectedMemory(null);
    if (onClose) {
      onClose();
    }
  }, [stopScanning, dispatch, onClose]);

  // Cleanup
  useEffect(() => {
    return () => {
      dispatch(pause());
    };
  }, [dispatch]);

  return (
    <div className="relative w-full h-full min-h-screen bg-warm-gray-900">
      <ARSession onSessionStart={handleSessionStart} onSessionEnd={handleSessionEnd}>
        {/* Camera feed placeholder - in production, this would show actual camera */}
        <div
          className={cn(
            'absolute inset-0',
            'bg-gradient-to-b from-warm-gray-800 to-warm-gray-900'
          )}
        >
          {/* Scanning indicator */}
          <AnimatePresence>
            {isScanning && !detectedMemory && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                {/* Scanning frame */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={cn(
                    'w-64 h-64 rounded-2xl',
                    'border-2 border-dashed border-beige-300/50'
                  )}
                />

                <Paragraph className="text-beige-300 mt-6">
                  Hướng camera vào ảnh in...
                </Paragraph>

                {/* Scanning animation */}
                <motion.div
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-wood-brown to-transparent"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3D Canvas overlay */}
          <ARCanvas>
            <ImageMarker
              isDetected={trackedImages.length > 0}
              label={detectedMemory?.title}
              onTap={togglePlayPause}
            />
          </ARCanvas>
        </div>

        {/* Detected memory overlay */}
        <AnimatePresence>
          {detectedMemory && (
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ duration: 0.5 }}
              className="absolute bottom-24 inset-x-4"
            >
              <div
                className={cn(
                  'p-6 rounded-2xl',
                  'bg-beige-100/95 backdrop-blur-lg',
                  'shadow-2xl'
                )}
              >
                <div className="flex items-center gap-4 mb-4">
                  <motion.button
                    onClick={togglePlayPause}
                    className={cn(
                      'w-14 h-14 rounded-full',
                      'bg-wood-brown text-beige-50',
                      'flex items-center justify-center',
                      'shadow-lg'
                    )}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon name={isPlaying ? 'pause' : 'play'} size="lg" />
                  </motion.button>

                  <div className="flex-1">
                    <p className="font-serif text-xl text-warm-gray-900">
                      {detectedMemory.title}
                    </p>
                    <p className="text-sm text-warm-gray-500">{detectedMemory.year}</p>
                  </div>

                  <AudioWaveform isPlaying={isPlaying} />
                </div>

                {detectedMemory.audio.transcript && (
                  <Paragraph size="sm" className="text-warm-gray-600 italic">
                    "{detectedMemory.audio.transcript.slice(0, 100)}..."
                  </Paragraph>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute top-20 inset-x-4 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-warm-gray-900/60 rounded-full backdrop-blur-sm">
            <Icon name="sparkles" size="sm" className="text-wood-brown" />
            <span className="text-beige-100 text-sm">AR Mode</span>
          </div>
        </motion.div>
      </ARSession>
    </div>
  );
};
