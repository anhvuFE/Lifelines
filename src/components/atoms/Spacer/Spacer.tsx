import type { FC } from 'react';
import { cn } from '@/utils/cn';

type SpacerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'section';

interface SpacerProps {
  size?: SpacerSize;
  className?: string;
}

const sizeStyles: Record<SpacerSize, string> = {
  xs: 'h-2',
  sm: 'h-4',
  md: 'h-8',
  lg: 'h-12',
  xl: 'h-16',
  '2xl': 'h-24',
  section: 'h-32 md:h-40',
};

/**
 * Consistent vertical spacing component
 * Use section size between major page sections
 */
export const Spacer: FC<SpacerProps> = ({ size = 'md', className }) => {
  return <div className={cn(sizeStyles[size], className)} aria-hidden="true" />;
};
