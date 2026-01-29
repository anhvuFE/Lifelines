import { forwardRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

type ParagraphSize = 'sm' | 'base' | 'lg' | 'xl';

interface ParagraphProps {
  size?: ParagraphSize;
  muted?: boolean;
  serif?: boolean;
  animate?: boolean;
  className?: string;
  children?: ReactNode;
}

const sizeStyles: Record<ParagraphSize, string> = {
  sm: 'text-sm leading-relaxed',
  base: 'text-base leading-[1.8] md:text-lg',
  lg: 'text-lg leading-[1.8] md:text-xl',
  xl: 'text-xl leading-[1.7] md:text-2xl',
};

export const Paragraph = forwardRef<HTMLParagraphElement, ParagraphProps>(
  ({ size = 'base', muted = false, serif = false, animate = false, className, children }, ref) => {
    const baseStyles = cn(
      serif ? 'font-serif' : 'font-sans',
      sizeStyles[size],
      muted ? 'text-ink-muted' : 'text-ink-light',
      className
    );

    if (animate) {
      return (
        <motion.p
          ref={ref}
          className={baseStyles}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-50px' }}
        >
          {children}
        </motion.p>
      );
    }

    return (
      <p ref={ref} className={baseStyles}>
        {children}
      </p>
    );
  }
);

Paragraph.displayName = 'Paragraph';
