import { useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { useARSession } from '../hooks/useARSession';
import { Button, Paragraph, Icon } from '@/components/atoms';

interface ARSessionProps {
  children: ReactNode;
  onSessionStart?: () => void;
  onSessionEnd?: () => void;
}

/**
 * AR Session manager component
 * Handles session lifecycle and permission states
 */
export const ARSession: React.FC<ARSessionProps> = ({
  children,
  onSessionStart,
  onSessionEnd,
}) => {
  const { status, isSupported, error, requestSession, endSession } = useARSession();

  useEffect(() => {
    if (status === 'active' && onSessionStart) {
      onSessionStart();
    }
    if (status === 'idle' && onSessionEnd) {
      onSessionEnd();
    }
  }, [status, onSessionStart, onSessionEnd]);

  // Unsupported state
  if (status === 'unsupported') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 text-center">
        <div
          className={cn(
            'w-16 h-16 mb-6 rounded-full',
            'bg-beige-200 flex items-center justify-center'
          )}
        >
          <Icon name="phone" size="lg" className="text-warm-gray-400" />
        </div>
        <Paragraph className="text-warm-gray-600 max-w-sm mb-4">
          {error || 'AR không được hỗ trợ trên thiết bị này'}
        </Paragraph>
        <Paragraph size="sm" className="text-warm-gray-400">
          Hãy thử sử dụng trình duyệt Chrome trên thiết bị Android hoặc Safari trên iOS mới nhất.
        </Paragraph>
      </div>
    );
  }

  // Permission denied state
  if (status === 'denied') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 text-center">
        <div
          className={cn(
            'w-16 h-16 mb-6 rounded-full',
            'bg-red-100 flex items-center justify-center'
          )}
        >
          <Icon name="close" size="lg" className="text-red-500" />
        </div>
        <Paragraph className="text-warm-gray-600 max-w-sm mb-4">
          Cần quyền truy cập camera để sử dụng AR
        </Paragraph>
        <Button variant="secondary" onClick={requestSession}>
          Thử lại
        </Button>
      </div>
    );
  }

  // Idle/requesting state - show start button
  if (status === 'idle' || status === 'requesting') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className={cn(
              'w-24 h-24 mb-8 rounded-full',
              'bg-wood-brown/10 flex items-center justify-center'
            )}
          >
            <Icon name="sparkles" size="xl" className="w-12 h-12 text-wood-brown" />
          </div>
        </motion.div>

        <Paragraph className="text-warm-gray-600 max-w-sm mb-6">
          Quét ảnh in để nghe lại câu chuyện của người thân
        </Paragraph>

        <Button
          onClick={requestSession}
          loading={status === 'requesting'}
          disabled={!isSupported || status === 'requesting'}
        >
          <Icon name="phone" size="sm" />
          Bắt đầu AR
        </Button>

        <Paragraph size="sm" className="text-warm-gray-400 mt-4">
          Yêu cầu quyền truy cập camera
        </Paragraph>
      </div>
    );
  }

  // Active state - show AR content
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="relative w-full h-full"
      >
        {children}

        {/* Exit button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={endSession}
          className={cn(
            'absolute bottom-8 left-1/2 -translate-x-1/2',
            'px-6 py-3 rounded-full',
            'bg-warm-gray-900/80 text-beige-100',
            'backdrop-blur-sm',
            'hover:bg-warm-gray-900',
            'transition-colors duration-300'
          )}
        >
          Thoát AR
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
};
