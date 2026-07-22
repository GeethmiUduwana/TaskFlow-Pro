import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Task, TaskPriority, TaskStatus } from '../../types/task.types';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../../constants/task.constants';

const taskFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .max(200, 'Title cannot exceed 200 characters'),
  description: z.string().trim().min(1, 'Description is required'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH'] as const, {
    required_error: 'Priority is required',
  }),
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED'] as const, {
    required_error: 'Status is required',
  }),
  dueDate: z
    .string()
    .min(1, 'Due date is required')
    .refine(
      (val) => {
        if (!val) return false;
        const date = new Date(val);
        if (isNaN(date.getTime())) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date >= today;
      },
      { message: 'Due date cannot be before today' }
    ),
});

type TaskFormValues = z.infer<typeof taskFormSchema>;

interface TaskFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TaskFormValues) => Promise<void> | void;
  task?: Task | null;
  isLoading?: boolean;
}

export const TaskFormModal: React.FC<TaskFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  task,
  isLoading = false,
}) => {
  const isEditing = !!task;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: '',
      description: '',
      priority: 'MEDIUM',
      status: 'PENDING',
      dueDate: new Date().toISOString().split('T')[0],
    },
  });

  useEffect(() => {
    if (task) {
      const dateFormatted = task.dueDate
        ? new Date(task.dueDate).toISOString().split('T')[0]
        : '';
      reset({
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        status: task.status,
        dueDate: dateFormatted,
      });
    } else {
      reset({
        title: '',
        description: '',
        priority: 'MEDIUM',
        status: 'PENDING',
        dueDate: new Date().toISOString().split('T')[0],
      });
    }
  }, [task, reset, isOpen]);

  const handleFormSubmit = async (data: TaskFormValues) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Task' : 'Create New Task'}
      description={
        isEditing
          ? 'Update details for this task below.'
          : 'Fill in the information to create a new task.'
      }
      size="md"
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        {/* Title */}
        <Input
          label="Title *"
          placeholder="e.g. Implement User Authentication"
          error={errors.title?.message}
          {...register('title')}
        />

        {/* Description */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 tracking-wide uppercase">
            Description <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={3}
            placeholder="Add task description or guidelines..."
            className="w-full text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 p-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-colors"
            {...register('description', { required: 'Description is required' })}
          />
          {errors.description && (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.description.message}</p>
          )}
        </div>

        {/* Priority & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Priority *"
            options={PRIORITY_OPTIONS.map((p) => ({ label: p.label, value: p.value }))}
            error={errors.priority?.message}
            {...register('priority')}
          />

          <Select
            label="Status *"
            options={STATUS_OPTIONS.map((s) => ({ label: s.label, value: s.value }))}
            error={errors.status?.message}
            {...register('status')}
          />
        </div>

        {/* Due Date */}
        <Input
          type="date"
          label="Due Date *"
          min={new Date().toISOString().split('T')[0]}
          error={errors.dueDate?.message}
          {...register('dueDate')}
        />

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700/60">
          <Button variant="outline" type="button" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" isLoading={isLoading}>
            {isEditing ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
