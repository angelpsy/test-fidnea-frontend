export enum TaskStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  ARCHIVED = 'ARCHIVED',
}

export interface TaskBase {
  title: string;
  description?: string | null;
  status: TaskStatus;
}

export interface Task extends TaskBase {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput extends TaskBase {}

export interface UpdateTaskInput extends Partial<TaskBase> {}

export interface TasksFilter {
  title?: string;
  status?: TaskStatus;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
