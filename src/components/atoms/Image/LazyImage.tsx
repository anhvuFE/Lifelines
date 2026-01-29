import { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface LazyImageProps {
  src: string;
  alt: string;
  aspectRatio?: 'square' | 'video' | 'portrait' | 'auto';
  objectFit?: 'cover' | 'contain' | 'fill';
  enableZoom?: boolean;
  className?: string;
}

const aspectRatioStyles: Record<string, string> = {
  square: 'aspect-square',
  video: 'aspect-video',
  portrait: 'aspect-[3/4]',
  auto: '',
};

/**
 * Lazy loading image with blur-up effect and slow zoom on hover
 * Respects reduced motion preferences
 */
export const LazyImage = forwardRef<HTMLImageElement, LazyImageProps>(
  (
    {
      src,
      alt,
      aspectRatio = 'auto',
      objectFit = 'cover',
      enableZoom = false,
      className,
    },
    ref
  ) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);
    const prefersReducedMotion = usePrefersReducedMotion();

    const handleLoad = () => {
      setIsLoaded(true);
    };

    const handleError = () => {
      setHasError(true);
    };

    return (
      <div
        className={cn(
          'relative overflow-hidden bg-beige-200',
          aspectRatioStyles[aspectRatio],
          className
        )}
      >
        {/* Placeholder skeleton */}
        <AnimatePresence>
          {!isLoaded && !hasError && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-beige-200 animate-pulse"
            />
          )}
        </AnimatePresence>

        {/* Error state */}
        {hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-beige-200 text-warm-gray-500">
            <svg
              className="w-12 h-12"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}

        {/* Actual image */}
        {!hasError && (
          <motion.img
            ref={ref}
            src={src}
            alt={alt}
            loading="lazy"
            onLoad={handleLoad}
            onError={handleError}
            className={cn(
              'w-full h-full transition-opacity duration-600',
              objectFit === 'cover' && 'object-cover',
              objectFit === 'contain' && 'object-contain',
              objectFit === 'fill' && 'object-fill',
              isLoaded ? 'opacity-100' : 'opacity-0'
            )}
            whileHover={
              enableZoom && !prefersReducedMotion
                ? { scale: 1.05, transition: { duration: 1.2, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } }
                : undefined
            }
          />
        )}
      </div>
    );
  }
);

LazyImage.displayName = 'LazyImage';
