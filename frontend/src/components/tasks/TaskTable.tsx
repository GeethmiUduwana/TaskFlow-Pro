import React from 'react';
import { Eye, Edit3, Trash2, Calendar, AlertCircle } from 'lucide-react';
import { Task } from '../../types/task.types';
import { Badge } from '../common/Badge';
import { Skeleton } from '../common/Skeleton';
import { formatDate, getPriorityBadgeStyle, getStatusBadgeStyle, isOverdue } from '../../utils/formatters';

interface TaskTableProps {
  tasks: Task[];
  isLoading: boolean;
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export const TaskTable: React.FC<TaskTableProps> = ({
  tasks,
  isLoading,
  onView,
  onEdit,
  onDelete,
}) => {
  if (isLoading) {
    return (
      <div className="w-full space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            <Skeleton variant="text" width="30%" height={20} />
            <Skeleton variant="text" width="15%" height={20} />
            <Skeleton variant="text" width="15%" height={20} />
            <Skeleton variant="text" width="15%" height={20} />
            <Skeleton variant="text" width="10%" height={20} />
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-center">
        <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-700/60 text-slate-400 flex items-center justify-center mb-4">
          <Calendar className="w-7 h-7" />
        </div>
        <h4 className="text-base font-bold text-slate-800 dark:text-slate-200">No tasks found</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
          No task match your current search or filter criteria. Try clearing filters or create a new task.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800 shadow-sm">
      <table className="w-full text-left border-collapse min-w-[700px]">
        <thead>
          <tr className="border-b border-slate-200/80 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-900/40 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <th className="py-4 px-6">Task Title</th>
            <th className="py-4 px-4">Priority</th>
            <th className="py-4 px-4">Status</th>
            <th className="py-4 px-4">Due Date</th>
            <th className="py-4 px-4">Created Date</th>
            <th className="py-4 px-6 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-sm">
          {tasks.map((task) => {
            const priorityStyle = getPriorityBadgeStyle(task.priority);
            const statusStyle = getStatusBadgeStyle(task.status);
            const overdue = isOverdue(task.dueDate, task.status);

            return (
              <tr
                key={task.id}
                className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors group"
              >
                {/* Title & Description */}
                <td className="py-4 px-6">
                  <div className="flex flex-col max-w-xs">
                    <span className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">
                      {task.title}
                    </span>
                    {task.description && (
                      <span className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {task.description}
                      </span>
                    )}
                  </div>
                </td>

                {/* Priority */}
                <td className="py-4 px-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${priorityStyle.bg} ${priorityStyle.text} ${priorityStyle.border}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${priorityStyle.dot}`} />
                    {task.priority}
                  </span>
                </td>

                {/* Status */}
                <td className="py-4 px-4">
                  <Badge variant="default" className={`${statusStyle.bg} ${statusStyle.text}`}>
                    {statusStyle.label}
                  </Badge>
                </td>

                {/* Due Date */}
                <td className="py-4 px-4 whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={
                        overdue
                          ? 'text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1'
                          : 'text-slate-600 dark:text-slate-300'
                      }
                    >
                      {formatDate(task.dueDate)}
                      {overdue && <span title="Overdue"><AlertCircle className="w-3.5 h-3.5" /></span>}
                    </span>
                  </div>
                </td>

                {/* Created Date */}
                <td className="py-4 px-4 whitespace-nowrap text-slate-500 dark:text-slate-400 text-xs">
                  {formatDate(task.createdAt)}
                </td>

                {/* Actions */}
                <td className="py-4 px-6 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onView(task)}
                      title="View Task Details"
                      className="p-1.5 text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-slate-700/60 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(task)}
                      title="Edit Task"
                      className="p-1.5 text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-slate-700/60 rounded-lg transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(task)}
                      title="Delete Task"
                      className="p-1.5 text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-700/60 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
