import React from 'react';
import { cn } from '../../utils/cn';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  variant = 'rectangular',
  width,
  height,
}) => {
  const variants = {
    text: 'rounded-md h-4 w-full',
    circular: 'rounded-full',
    rectangular: 'rounded-xl',
  };

  const style = {
    width: width,
    height: height,
  };

  return (
    <div
      className={cn(
        'animate-pulse bg-slate-200 dark:bg-slate-700/60',
        variants[variant],
        className
      )}
      style={style}
    />
  );
};
