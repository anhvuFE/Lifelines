import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/atoms';
import type { Memory } from '@/types';

interface PhotoGalleryProps {
  memories: Memory[];
  activeIndex: number;
  onPrevious: () => void;
  onNext: () => void;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  memories,
  activeIndex,
  onPrevious,
  onNext,
}) => {
  const activeMemory = memories[activeIndex];

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Photo container */}
      <div
        className={cn(
          'relative aspect-[3/4] rounded-2xl overflow-hidden',
          'bg-beige-800/50',
          'shadow-2xl'
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMemory.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            {/* Placeholder - in production would show actual image */}
            <div
              className={cn(
                'w-full h-full',
                'bg-gradient-to-br from-beige-300 to-beige-400',
                'flex items-center justify-center'
              )}
            >
              <div className="text-center p-8">
                <Icon name="heart" size="xl" className="w-16 h-16 text-wood-brown/40 mx-auto mb-4" />
                <p className="text-wood-brown/60 font-serif text-lg">
                  {activeMemory.title}
                </p>
                <p className="text-wood-brown/40 text-sm mt-2">{activeMemory.year}</p>
              </div>
            </div>

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-warm-gray-900/60 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Memory info overlay */}
        <div className="absolute bottom-0 inset-x-0 p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMemory.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <h2 className="font-serif text-2xl md:text-3xl text-beige-100 mb-2">
                {activeMemory.title}
              </h2>
              <p className="text-beige-200/80 text-sm md:text-base">
                {activeMemory.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="absolute inset-y-0 -left-4 md:-left-16 flex items-center">
        <motion.button
          onClick={onPrevious}
          disabled={activeIndex === 0}
          className={cn(
            'p-3 rounded-full',
            'bg-beige-100/10 backdrop-blur-sm',
            'text-beige-100 hover:bg-beige-100/20',
            'transition-colors duration-300',
            'disabled:opacity-30 disabled:cursor-not-allowed'
          )}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Ký ức trước"
        >
          <Icon name="arrow-left" size="lg" />
        </motion.button>
      </div>

      <div className="absolute inset-y-0 -right-4 md:-right-16 flex items-center">
        <motion.button
          onClick={onNext}
          disabled={activeIndex === memories.length - 1}
          className={cn(
            'p-3 rounded-full',
            'bg-beige-100/10 backdrop-blur-sm',
            'text-beige-100 hover:bg-beige-100/20',
            'transition-colors duration-300',
            'disabled:opacity-30 disabled:cursor-not-allowed'
          )}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Ký ức sau"
        >
          <Icon name="arrow-right" size="lg" />
        </motion.button>
      </div>
    </div>
  );
};
