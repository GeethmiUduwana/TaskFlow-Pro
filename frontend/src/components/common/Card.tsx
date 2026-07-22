import React, { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, glass = false }) => {
  return (
    <div
      className={cn(
        'rounded-xl transition-all duration-200 overflow-hidden',
        glass
          ? 'glass shadow-sm hover:shadow-md'
          : 'bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-md',
        className
      )}
    >
      {children}
    </div>
  );
};
