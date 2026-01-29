import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import type { Memory } from '@/types';

interface MemoryTimelineProps {
  memories: Memory[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export const MemoryTimeline: React.FC<MemoryTimelineProps> = ({
  memories,
  activeIndex,
  onSelect,
}) => {
  return (
    <div className="flex justify-center gap-4 md:gap-6">
      {memories.map((memory, index) => (
        <button
          key={memory.id}
          onClick={() => onSelect(index)}
          className={cn(
            'relative flex flex-col items-center gap-2',
            'transition-opacity duration-300',
            index === activeIndex ? 'opacity-100' : 'opacity-50 hover:opacity-75'
          )}
          aria-label={`${memory.title} - ${memory.year}`}
          aria-current={index === activeIndex ? 'true' : undefined}
        >
          {/* Dot */}
          <motion.div
            className={cn(
              'w-3 h-3 md:w-4 md:h-4 rounded-full',
              'transition-colors duration-300',
              index === activeIndex ? 'bg-wood-brown' : 'bg-beige-400'
            )}
            animate={index === activeIndex ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: 0.5 }}
          />

          {/* Year */}
          <span
            className={cn(
              'text-xs md:text-sm font-medium',
              'transition-colors duration-300',
              index === activeIndex ? 'text-beige-100' : 'text-beige-400'
            )}
          >
            {memory.year}
          </span>
        </button>
      ))}

      {/* Connection line */}
      <div className="absolute top-1.5 md:top-2 left-0 right-0 h-0.5 bg-beige-600 -z-10" />
    </div>
  );
};
