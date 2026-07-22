import React from 'react';
import { CheckSquare, Clock, Loader2, CheckCircle2, AlertOctagon } from 'lucide-react';
import { StatCard } from './StatCard';
import { TaskStats } from '../../types/task.types';

interface DashboardOverviewProps {
  stats?: TaskStats;
  isLoading: boolean;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ stats, isLoading }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <StatCard
        title="Total Tasks"
        value={stats?.total || 0}
        icon={<CheckSquare className="w-6 h-6" />}
        color="blue"
        isLoading={isLoading}
        subtitle="All created tasks"
      />
      <StatCard
        title="Pending Tasks"
        value={stats?.pending || 0}
        icon={<Clock className="w-6 h-6" />}
        color="slate"
        isLoading={isLoading}
        subtitle="Awaiting action"
      />
      <StatCard
        title="In Progress"
        value={stats?.inProgress || 0}
        icon={<Loader2 className="w-6 h-6 animate-spin-slow" />}
        color="amber"
        isLoading={isLoading}
        subtitle="Currently working"
      />
      <StatCard
        title="Completed"
        value={stats?.completed || 0}
        icon={<CheckCircle2 className="w-6 h-6" />}
        color="emerald"
        isLoading={isLoading}
        subtitle="Finished tasks"
      />
      <StatCard
        title="Overdue"
        value={stats?.overdue || 0}
        icon={<AlertOctagon className="w-6 h-6" />}
        color="rose"
        isLoading={isLoading}
        subtitle="Past due date"
      />
    </div>
  );
};
