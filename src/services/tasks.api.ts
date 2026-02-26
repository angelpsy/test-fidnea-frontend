import api from './api';
import { Task, TaskStatus, CreateTaskInput, UpdateTaskInput, TasksFilter } from '../types/task';

export const tasksApi = {
  getAll: async (filter?: TasksFilter): Promise<Task[]> => {
    const response = await api.get('/tasks', { params: filter });
    return response.data;
  },

  getById: async (id: string): Promise<Task> => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  create: async (data: CreateTaskInput): Promise<Task> => {
    const response = await api.post('/tasks', data);
    return response.data;
  },

  update: async (id: string, data: UpdateTaskInput): Promise<Task> => {
    const response = await api.put(`/tasks/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};
