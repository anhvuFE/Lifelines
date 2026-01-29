import { motion } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/utils/cn';

interface Photo {
  src: string;
  alt: string;
  caption?: string;
}

interface PhotoStackProps {
  photos: Photo[];
  className?: string;
}

export const PhotoStack: React.FC<PhotoStackProps> = ({ photos, className }) => {
  const [isHovered, setIsHovered] = useState(false);

  const stackVariants = {
    stacked: (i: number) => ({
      rotate: (i - 1) * 5,
      x: (i - 1) * 3,
      y: (i - 1) * 3,
      scale: 1 - i * 0.02,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    }),
    spread: (i: number) => ({
      rotate: (i - 1) * 8,
      x: (i - 1) * 60,
      y: i % 2 === 0 ? -20 : 20,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    }),
  };

  return (
    <div
      className={cn('relative', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-64 h-80">
        {photos.slice(0, 3).map((photo, index) => (
          <motion.div
            key={index}
            custom={index}
            variants={stackVariants}
            animate={isHovered ? 'spread' : 'stacked'}
            className={cn(
              'absolute inset-0',
              'bg-cream p-2 pb-10 shadow-photo cursor-pointer',
              'transform-gpu'
            )}
            style={{ zIndex: photos.length - index }}
          >
            <div className="w-full h-full overflow-hidden">
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover"
              />
            </div>
            {photo.caption && (
              <p className="absolute bottom-2 left-2 right-2 text-center font-serif text-ink-muted text-xs italic">
                {photo.caption}
              </p>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
