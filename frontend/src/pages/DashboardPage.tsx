import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, ArrowRight, CheckSquare, Clock, AlertTriangle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useTaskStats, useTasks, useCreateTask, useUpdateTask } from '../hooks/useTasks';
import { DashboardOverview } from '../components/dashboard/DashboardOverview';
import { TaskTable } from '../components/tasks/TaskTable';
import { TaskFormModal } from '../components/tasks/TaskFormModal';
import { TaskViewModal } from '../components/tasks/TaskViewModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { useDeleteTask } from '../hooks/useTasks';
import { Task } from '../types/task.types';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data: stats, isLoading: isStatsLoading } = useTaskStats();
  const { data: recentTasksData, isLoading: isTasksLoading } = useTasks({
    limit: 5,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const createTaskMutation = useCreateTask();
  const updateTaskMutation = useUpdateTask();
  const deleteTaskMutation = useDeleteTask();

  const handleSaveTask = async (data: any) => {
    if (selectedTask) {
      await updateTaskMutation.mutateAsync({ id: selectedTask.id, data });
    } else {
      await createTaskMutation.mutateAsync(data);
    }
    setIsCreateOpen(false);
    setSelectedTask(null);
  };

  const handleDeleteTask = async () => {
    if (taskToDelete) {
      await deleteTaskMutation.mutateAsync(taskToDelete.id);
      setTaskToDelete(null);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600 text-white shadow-xl shadow-brand-500/10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {user?.name || 'Admin'}! 👋
          </h1>
          <p className="text-brand-100 text-sm mt-1 max-w-xl">
            Here is your workload overview for today. You have{' '}
            <span className="font-bold underline">{stats?.pending || 0} pending tasks</span> waiting for action.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsCreateOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
            className="font-bold shadow-md bg-white text-brand-700 hover:bg-brand-50 border-none"
          >
            Create Task
          </Button>
        </div>
      </div>

      {/* Statistic Cards Overview */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
          System Overview & Metrics
        </h2>
        <DashboardOverview stats={stats} isLoading={isStatsLoading} />
      </section>

      {/* Recent Activity Table */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              Recent Tasks
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your 5 most recently created tasks
            </p>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/tasks')}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="text-brand-600 dark:text-brand-400 font-semibold"
          >
            View All Tasks
          </Button>
        </div>

        <TaskTable
          tasks={recentTasksData?.items || []}
          isLoading={isTasksLoading}
          onView={(task) => {
            setSelectedTask(task);
            setIsViewOpen(true);
          }}
          onEdit={(task) => {
            setSelectedTask(task);
            setIsCreateOpen(true);
          }}
          onDelete={(task) => setTaskToDelete(task)}
        />
      </section>

      {/* Task Create / Edit Modal */}
      <TaskFormModal
        isOpen={isCreateOpen}
        onClose={() => {
          setIsCreateOpen(false);
          setSelectedTask(null);
        }}
        onSubmit={handleSaveTask}
        task={selectedTask}
        isLoading={createTaskMutation.isPending || updateTaskMutation.isPending}
      />

      {/* Task View Detail Modal */}
      <TaskViewModal
        isOpen={isViewOpen}
        onClose={() => {
          setIsViewOpen(false);
          setSelectedTask(null);
        }}
        task={selectedTask}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={!!taskToDelete}
        onClose={() => setTaskToDelete(null)}
        onConfirm={handleDeleteTask}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title}"? This action cannot be undone.`}
        isLoading={deleteTaskMutation.isPending}
      />
    </div>
  );
};
