import React from 'react';
import { Search, Filter, ArrowUpDown, X } from 'lucide-react';
import { TaskPriority, TaskStatus } from '../../types/task.types';
import { PRIORITY_OPTIONS, STATUS_OPTIONS, SORT_OPTIONS } from '../../constants/task.constants';

interface TaskFilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedStatuses: TaskStatus[];
  onStatusToggle: (status: TaskStatus) => void;
  selectedPriorities: TaskPriority[];
  onPriorityToggle: (priority: TaskPriority) => void;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onSortChange: (sortBy: any, sortOrder: 'asc' | 'desc') => void;
  onClearFilters: () => void;
}

export const TaskFilterBar: React.FC<TaskFilterBarProps> = ({
  search,
  onSearchChange,
  selectedStatuses,
  onStatusToggle,
  selectedPriorities,
  onPriorityToggle,
  sortBy,
  sortOrder,
  onSortChange,
  onClearFilters,
}) => {
  const hasActiveFilters =
    search || selectedStatuses.length > 0 || selectedPriorities.length > 0;

  const currentSortKey = `${sortBy}-${sortOrder}`;

  return (
    <div className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm space-y-4 transition-colors">
      {/* Top row: Search input & Sort Dropdown */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Filter tasks by title..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/60 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-colors"
          />
          {search && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 shrink-0">
          <ArrowUpDown className="w-4 h-4 text-slate-400 hidden sm:block" />
          <select
            value={currentSortKey}
            onChange={(e) => {
              const selected = SORT_OPTIONS.find(
                (opt) => `${opt.sortBy}-${opt.sortOrder}` === e.target.value
              );
              if (selected) {
                onSortChange(selected.sortBy, selected.sortOrder as 'asc' | 'desc');
              }
            }}
            className="text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/60 text-slate-800 dark:text-slate-200 px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={`${opt.sortBy}-${opt.sortOrder}`} value={`${opt.sortBy}-${opt.sortOrder}`}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter Badges Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-700/60">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 mr-2">
            <Filter className="w-3.5 h-3.5" />
            <span>Filters</span>
          </div>

          {/* Status Filter Chips */}
          {STATUS_OPTIONS.map((status) => {
            const isSelected = selectedStatuses.includes(status.value);
            return (
              <button
                key={status.value}
                onClick={() => onStatusToggle(status.value)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {status.label}
              </button>
            );
          })}

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block" />

          {/* Priority Filter Chips */}
          {PRIORITY_OPTIONS.map((priority) => {
            const isSelected = selectedPriorities.includes(priority.value);
            return (
              <button
                key={priority.value}
                onClick={() => onPriorityToggle(priority.value)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 border-slate-900 dark:border-slate-100 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {priority.label} Priority
              </button>
            );
          })}
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 ml-auto"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    </div>
  );
};
