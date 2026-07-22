import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, ListFilter } from 'lucide-react';
import {
  useTasks,
  useCreateTask,
  useUpdateTask,
  useDeleteTask,
} from '../hooks/useTasks';
import { useDebounce } from '../hooks/useDebounce';
import { TaskFilterBar } from '../components/tasks/TaskFilterBar';
import { TaskTable } from '../components/tasks/TaskTable';
import { Pagination } from '../components/tasks/Pagination';
import { TaskFormModal } from '../components/tasks/TaskFormModal';
import { TaskViewModal } from '../components/tasks/TaskViewModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { Button } from '../components/common/Button';
import { Task, TaskPriority, TaskStatus } from '../types/task.types';

export const TasksPage: React.FC = () => {
  const { globalSearch } = (useOutletContext() as { globalSearch?: string }) || {};

  const [search, setSearch] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState<TaskStatus[]>([]);
  const [selectedPriorities, setSelectedPriorities] = useState<TaskPriority[]>([]);
  const [sortBy, setSortBy] = useState<any>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const pageSize = 8;

  // Use top bar search or local search input
  const activeSearch = search || globalSearch || '';
  const debouncedSearch = useDebounce(activeSearch, 300);

  const { data: tasksData, isLoading } = useTasks({
    search: debouncedSearch,
    status: selectedStatuses,
    priority: selectedPriorities,
    sortBy,
    sortOrder,
    page,
    limit: pageSize,
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const createTaskMutation = useCreateTask();
  const updateTaskMutation = useUpdateTask();
  const deleteTaskMutation = useDeleteTask();

  const handleStatusToggle = (status: TaskStatus) => {
    setSelectedStatuses((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
    setPage(1);
  };

  const handlePriorityToggle = (priority: TaskPriority) => {
    setSelectedPriorities((prev) =>
      prev.includes(priority) ? prev.filter((p) => p !== priority) : [...prev, priority]
    );
    setPage(1);
  };

  const handleSortChange = (newSortBy: any, newSortOrder: 'asc' | 'desc') => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
    setPage(1);
  };

  const handleClearFilters = () => {
    setSearch('');
    setSelectedStatuses([]);
    setSelectedPriorities([]);
    setSortBy('createdAt');
    setSortOrder('desc');
    setPage(1);
  };

  const handleSaveTask = async (data: any) => {
    if (selectedTask) {
      await updateTaskMutation.mutateAsync({ id: selectedTask.id, data });
    } else {
      await createTaskMutation.mutateAsync(data);
    }
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  const handleDeleteTask = async () => {
    if (taskToDelete) {
      await deleteTaskMutation.mutateAsync(taskToDelete.id);
      setTaskToDelete(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Tasks Management
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Create, filter, sort, and organize team tasks
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => {
            setSelectedTask(null);
            setIsModalOpen(true);
          }}
          leftIcon={<Plus className="w-4 h-4" />}
          className="font-bold shadow-md shadow-brand-500/20"
        >
          Create Task
        </Button>
      </div>

      {/* Search & Filter Bar */}
      <TaskFilterBar
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        selectedStatuses={selectedStatuses}
        onStatusToggle={handleStatusToggle}
        selectedPriorities={selectedPriorities}
        onPriorityToggle={handlePriorityToggle}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSortChange={handleSortChange}
        onClearFilters={handleClearFilters}
      />

      {/* Task Table */}
      <TaskTable
        tasks={tasksData?.items || []}
        isLoading={isLoading}
        onView={(task) => {
          setSelectedTask(task);
          setIsViewOpen(true);
        }}
        onEdit={(task) => {
          setSelectedTask(task);
          setIsModalOpen(true);
        }}
        onDelete={(task) => setTaskToDelete(task)}
      />

      {/* Pagination Controls */}
      <Pagination
        currentPage={tasksData?.meta.page || 1}
        totalPages={tasksData?.meta.totalPages || 1}
        totalItems={tasksData?.meta.total || 0}
        pageSize={pageSize}
        onPageChange={(p) => setPage(p)}
      />

      {/* Task Form Modal */}
      <TaskFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTask(null);
        }}
        onSubmit={handleSaveTask}
        task={selectedTask}
        isLoading={createTaskMutation.isPending || updateTaskMutation.isPending}
      />

      {/* Task View Modal */}
      <TaskViewModal
        isOpen={isViewOpen}
        onClose={() => {
          setIsViewOpen(false);
          setSelectedTask(null);
        }}
        task={selectedTask}
        onEdit={(task) => {
          setSelectedTask(task);
          setIsModalOpen(true);
        }}
      />

      {/* Delete Confirm Modal */}
      <ConfirmDialog
        isOpen={!!taskToDelete}
        onClose={() => setTaskToDelete(null)}
        onConfirm={handleDeleteTask}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title}"? This process cannot be undone.`}
        isLoading={deleteTaskMutation.isPending}
      />
    </div>
  );
};
