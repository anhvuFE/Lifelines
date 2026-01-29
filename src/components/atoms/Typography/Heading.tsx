import { forwardRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

interface HeadingProps {
  as?: HeadingLevel;
  animate?: boolean;
  accent?: boolean;
  className?: string;
  children?: ReactNode;
  id?: string;
}

const headingStyles: Record<HeadingLevel, string> = {
  h1: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.05]',
  h2: 'text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-[1.1]',
  h3: 'text-2xl md:text-3xl font-normal leading-[1.2]',
  h4: 'text-xl md:text-2xl font-normal',
  h5: 'text-lg md:text-xl font-normal',
  h6: 'text-base md:text-lg font-medium',
};

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ as = 'h2', animate = false, accent = false, className, children, id }, ref) => {
    const baseStyles = cn(
      'font-serif text-ink',
      headingStyles[as],
      accent && 'italic text-ink-faded',
      className
    );

    if (animate) {
      const MotionTag = motion[as];
      return (
        <MotionTag
          ref={ref}
          id={id}
          className={baseStyles}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-100px' }}
        >
          {children}
        </MotionTag>
      );
    }

    const Component = as;
    return (
      <Component ref={ref} id={id} className={baseStyles}>
        {children}
      </Component>
    );
  }
);

Heading.displayName = 'Heading';
