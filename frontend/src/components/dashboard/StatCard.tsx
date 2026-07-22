import React, { ReactNode } from 'react';
import { Card } from '../common/Card';
import { Skeleton } from '../common/Skeleton';
import { cn } from '../../utils/cn';

interface StatCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  color: 'blue' | 'slate' | 'amber' | 'emerald' | 'rose';
  isLoading?: boolean;
  subtitle?: string;
  trend?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color,
  isLoading = false,
  subtitle,
  trend,
}) => {
  const colorStyles = {
    blue: {
      bg: 'bg-brand-500/10 text-brand-600 dark:text-brand-400',
      border: 'hover:border-brand-500/40',
      glow: 'shadow-brand-500/5',
    },
    slate: {
      bg: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
      border: 'hover:border-slate-500/40',
      glow: 'shadow-slate-500/5',
    },
    amber: {
      bg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      border: 'hover:border-amber-500/40',
      glow: 'shadow-amber-500/5',
    },
    emerald: {
      bg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      border: 'hover:border-emerald-500/40',
      glow: 'shadow-emerald-500/5',
    },
    rose: {
      bg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
      border: 'hover:border-rose-500/40',
      glow: 'shadow-rose-500/5',
    },
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <Skeleton variant="text" width="60%" height={16} />
          <Skeleton variant="circular" width={40} height={40} />
        </div>
        <div className="mt-4">
          <Skeleton variant="text" width="40%" height={32} />
        </div>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        'p-6 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg',
        colorStyles[color].border,
        colorStyles[color].glow
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <h3 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 mt-2">
            {value.toLocaleString()}
          </h3>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={cn('p-3.5 rounded-2xl shrink-0', colorStyles[color].bg)}>{icon}</div>
      </div>
      {trend && (
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-400">{trend}</span>
        </div>
      )}
    </Card>
  );
};
