import api from './api';
import { User } from '../types/auth';

export const usersApi = {
  getCurrent: async (): Promise<User> => {
    const response = await api.get('/users/current');
    return response.data;
  },
};
