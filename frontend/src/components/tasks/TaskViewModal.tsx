import React from 'react';
import { Calendar, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Task } from '../../types/task.types';
import { Modal } from '../common/Modal';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { formatDate, getPriorityBadgeStyle, getStatusBadgeStyle, isOverdue } from '../../utils/formatters';

interface TaskViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  onEdit?: (task: Task) => void;
}

export const TaskViewModal: React.FC<TaskViewModalProps> = ({
  isOpen,
  onClose,
  task,
  onEdit,
}) => {
  if (!task) return null;

  const priorityStyle = getPriorityBadgeStyle(task.priority);
  const statusStyle = getStatusBadgeStyle(task.status);
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Task Overview" size="md">
      <div className="space-y-6">
        {/* Title */}
        <div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
            {task.title}
          </h3>
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${priorityStyle.bg} ${priorityStyle.text} ${priorityStyle.border}`}
            >
              <span className={`w-2 h-2 rounded-full mr-2 ${priorityStyle.dot}`} />
              {task.priority} Priority
            </span>
            <Badge variant="default" className={`${statusStyle.bg} ${statusStyle.text} font-bold px-3 py-1`}>
              {statusStyle.label}
            </Badge>
            {overdue && (
              <Badge variant="danger" className="font-bold px-3 py-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                Overdue
              </Badge>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Description</h4>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
            {task.description || 'No detailed description provided for this task.'}
          </p>
        </div>

        {/* Metadata grid */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Due Date</p>
              <p className={`text-sm font-bold ${overdue ? 'text-rose-600 dark:text-rose-400' : 'text-slate-800 dark:text-slate-200'}`}>
                {formatDate(task.dueDate)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Created Date</p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {formatDate(task.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700/60">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          {onEdit && (
            <Button
              variant="primary"
              onClick={() => {
                onClose();
                onEdit(task);
              }}
            >
              Edit Task
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};
