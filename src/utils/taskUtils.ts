import { TaskStatus } from '../types/task';

export const getStatusColor = (status: TaskStatus) => {
  switch (status) {
    case TaskStatus.OPEN: return '#6366f1'; // Indigo
    case TaskStatus.IN_PROGRESS: return '#f59e0b'; // Amber
    case TaskStatus.COMPLETED: return '#22c55e'; // Green
    case TaskStatus.ARCHIVED: return '#94a3b8'; // Slate
    default: return '#94a3b8';
  }
};

export const getStatusText = (status: TaskStatus) => {
  switch (status) {
    case TaskStatus.OPEN: return 'Open';
    case TaskStatus.IN_PROGRESS: return 'Doing';
    case TaskStatus.COMPLETED: return 'Done';
    case TaskStatus.ARCHIVED: return 'Paused';
    default: return status;
  }
};

export const TASK_STATUS_OPTIONS = [
  { value: TaskStatus.OPEN, label: 'Open' },
  { value: TaskStatus.IN_PROGRESS, label: 'Doing' },
  { value: TaskStatus.COMPLETED, label: 'Done' },
  { value: TaskStatus.ARCHIVED, label: 'Paused' },
];
